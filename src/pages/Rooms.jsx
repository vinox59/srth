import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AMENITIES, ROOMS, SITE } from '../data/site.js';
import { formatDate, formatINR } from '../utils.js';
import { usePageTitle } from '../hooks.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';
import BookingModal from '../components/BookingModal.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function Rooms() {
  usePageTitle('Rooms');
  const [params] = useSearchParams();
  const [active, setActive] = useState(null);

  const stay = {
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '2',
  };
  const guestCount = Number(stay.guests) || 0;

  return (
    <>
      <PageHero
        eyebrow="Accommodation"
        title="Our Rooms"
        sub="Comfortable, clean and secure rooms for couples, families and pilgrim groups."
      />

      <section className="section">
        <div className="container">
          {stay.checkIn && stay.checkOut && (
            <p className="stay-note" role="status">
              <Icon name="calendar" size={18} /> Showing rooms for {formatDate(stay.checkIn)} → {formatDate(stay.checkOut)} ·{' '}
              {stay.guests} {Number(stay.guests) === 1 ? 'guest' : 'guests'}
            </p>
          )}

          {ROOMS.map((r, i) => (
            <Reveal key={r.id} className={`room ${i % 2 ? 'room--flip' : ''}`}>
              <Photo src={`/images/rooms/${r.id}.jpg`} alt={`${r.name} at ${SITE.name}`} label={r.name} />
              <div className="room__body">
                <h2>{r.name}</h2>
                <p className="meta">
                  <Icon name="users" size={16} /> Up to {r.guests} guests · {r.size}
                  {guestCount > r.guests && <em className="warn">Too small for {guestCount} guests</em>}
                </p>
                <p>{r.desc}</p>
                <ul className="chips" aria-label={`${r.name} amenities`}>
                  {r.amenities.map((a) => (
                    <li key={a}>
                      <Icon name={AMENITIES[a].icon} size={16} />
                      {AMENITIES[a].label}
                    </li>
                  ))}
                </ul>
                <div className="room__foot">
                  <div className="price">
                    {r.price ? (
                      <>
                        <small>from</small> ₹{formatINR(r.price)} <small>/ night</small>
                      </>
                    ) : (
                      <span className="price__na">Rates on request</span>
                    )}
                  </div>
                  <button type="button" className="btn btn--gold" onClick={() => setActive(r)}>
                    Book Now
                  </button>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal className="note-strip">
            <Icon name="shield" size={26} />
            <p>
              Need a different arrangement or a group booking? Call us on{' '}
              <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a> and we will gladly help.
            </p>
          </Reveal>
        </div>
      </section>

      {active && <BookingModal room={active} defaults={stay} onClose={() => setActive(null)} />}
      <CtaBanner />
    </>
  );
}
