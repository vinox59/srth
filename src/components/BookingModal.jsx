import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { SITE } from '../data/site.js';
import { createBookingRequest, startPayment } from '../services/booking.js';
import { formatDate, formatINR, nightsBetween, toISODate } from '../utils.js';

export default function BookingModal({ room, defaults, onClose }) {
  const today = toISODate();
  const [f, setF] = useState({
    name: '',
    phone: '',
    email: '',
    checkIn: defaults.checkIn || '',
    checkOut: defaults.checkOut || '',
    guests: String(Math.min(Number(defaults.guests) || 2, room.guests)),
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const nights = nightsBetween(f.checkIn, f.checkOut);
  const total = room.price && nights ? room.price * nights : null;
  const set = (key) => (e) => setF((s) => ({ ...s, [key]: e.target.value }));

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector('input')?.focus();
    const onKey = (e) => e.key === 'Escape' && closeRef.current();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^\+?[\d\s-]{8,}$/.test(f.phone.trim())) return setError('Please enter a valid phone number.');
    if (nights < 1) return setError('Check-out must be after check-in.');
    setBusy(true);
    try {
      const booking = await createBookingRequest({
        room: { id: room.id, name: room.name },
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: f.email.trim(),
        checkIn: f.checkIn,
        checkOut: f.checkOut,
        guests: Number(f.guests),
        nights,
        total,
      });
      const payment = await startPayment(booking); // TODO(payment): see src/services/booking.js
      setDone({ booking, payment });
    } catch {
      setError('Something went wrong. Please try again or call us.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="book-title" ref={panelRef}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>

        {done ? (
          <div className="modal__done">
            <span className="modal__tick">
              <Icon name="check" size={30} />
            </span>
            <h2 id="book-title">Thank you, {done.booking.name}</h2>
            <p>
              Your request <strong>{done.booking.reference}</strong> for the <strong>{room.name}</strong> from{' '}
              {formatDate(done.booking.checkIn)} to {formatDate(done.booking.checkOut)} ({done.booking.nights}{' '}
              {done.booking.nights === 1 ? 'night' : 'nights'}) has been noted.
            </p>
            {SITE.demoMode && (
              <p className="notice">
                Demo mode: nothing has been sent or charged. Connect your backend and payment gateway in{' '}
                <code>src/services/booking.js</code>.
              </p>
            )}
            <button type="button" className="btn btn--gold" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="eyebrow">Reserve your stay</p>
            <h2 id="book-title">{room.name}</h2>
            <p className="modal__sub">
              Up to {room.guests} guests · {room.size}
            </p>

            <div className="form">
              <div className="field full">
                <label htmlFor="bk-name">Full name</label>
                <input id="bk-name" required autoComplete="name" value={f.name} onChange={set('name')} />
              </div>
              <div className="field">
                <label htmlFor="bk-phone">Phone</label>
                <input id="bk-phone" type="tel" required autoComplete="tel" value={f.phone} onChange={set('phone')} />
              </div>
              <div className="field">
                <label htmlFor="bk-email">Email (optional)</label>
                <input id="bk-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} />
              </div>
              <div className="field">
                <label htmlFor="bk-in">Check-in</label>
                <input id="bk-in" type="date" required min={today} value={f.checkIn} onChange={set('checkIn')} />
              </div>
              <div className="field">
                <label htmlFor="bk-out">Check-out</label>
                <input id="bk-out" type="date" required min={f.checkIn || today} value={f.checkOut} onChange={set('checkOut')} />
              </div>
              <div className="field full">
                <label htmlFor="bk-guests">Guests</label>
                <select id="bk-guests" value={f.guests} onChange={set('guests')}>
                  {Array.from({ length: room.guests }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="summary" aria-live="polite">
              {nights > 0 ? (
                <span>
                  {nights} {nights === 1 ? 'night' : 'nights'}
                  {total ? ` · Estimated total ₹${formatINR(total)}` : ' · Rates on request'}
                </span>
              ) : (
                <span>Select your dates to see a summary</span>
              )}
            </div>

            {error && (
              <p className="form__error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn--gold btn--block" disabled={busy}>
              {busy ? 'Please wait…' : 'Request Booking'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
