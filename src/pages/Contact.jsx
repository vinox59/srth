import { useState } from 'react';
import { SITE } from '../data/site.js';
import { sendEnquiry } from '../services/booking.js';
import { usePageTitle } from '../hooks.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Contact() {
  usePageTitle('Contact Us');
  const [f, setF] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendEnquiry(f);
      setStatus('sent');
      setF({ name: '', phone: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const info = [
    { icon: 'phone', title: 'Call us', text: SITE.phone, href: `tel:${SITE.phoneHref}` },
    { icon: 'chat', title: 'WhatsApp', text: 'Chat with us', href: `https://wa.me/${SITE.whatsapp}`, external: true },
    { icon: 'mail', title: 'Email', text: SITE.email, href: `mailto:${SITE.email}` },
  ];

  return (
    <>
      <PageHero eyebrow="Get in Touch" title="Contact Us" sub="We would be glad to help you plan your stay in Rameswaram." />

      <section className="section">
        <div className="container contact">
          <Reveal className="contact__info">
            {info.map((i) => (
              <a
                key={i.title}
                className="info"
                href={i.href}
                {...(i.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="info__icon">
                  <Icon name={i.icon} size={24} />
                </span>
                <span>
                  <b>{i.title}</b>
                  <small>{i.text}</small>
                </span>
              </a>
            ))}
            <div className="info">
              <span className="info__icon">
                <Icon name="pin" size={24} />
              </span>
              <span>
                <b>Visit us</b>
                <small>
                  {SITE.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </small>
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="card contact__form" onSubmit={submit}>
              <h2>Send us a message</h2>
              <div className="form">
                <div className="field">
                  <label htmlFor="ct-name">Full name</label>
                  <input id="ct-name" required autoComplete="name" value={f.name} onChange={set('name')} />
                </div>
                <div className="field">
                  <label htmlFor="ct-phone">Phone</label>
                  <input id="ct-phone" type="tel" required autoComplete="tel" value={f.phone} onChange={set('phone')} />
                </div>
                <div className="field full">
                  <label htmlFor="ct-email">Email (optional)</label>
                  <input id="ct-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} />
                </div>
                <div className="field full">
                  <label htmlFor="ct-msg">Message</label>
                  <textarea id="ct-msg" rows="5" required value={f.message} onChange={set('message')} />
                </div>
              </div>
              <button type="submit" className="btn btn--gold" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
              {status === 'sent' && (
                <p className="form__ok" role="status">
                  Thank you! We have received your message and will get back to you soon.
                  {SITE.demoMode && <span className="notice"> Demo mode: nothing has actually been sent yet (see src/services/booking.js).</span>}
                </p>
              )}
              {status === 'error' && (
                <p className="form__error" role="alert">
                  Something went wrong. Please call us instead.
                </p>
              )}
            </form>
          </Reveal>
        </div>

        <div className="container">
          <Reveal className="map">
            <iframe
              title={`Map of ${SITE.city}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
