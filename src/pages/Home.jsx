import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GALLERY, PILLARS, ROOMS, SITE } from '../data/site.js';
import { toISODate } from '../utils.js';
import { usePageTitle } from '../hooks.js';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';
import NearbyPlaces from '../components/NearbyPlaces.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

function AvailabilityBar() {
  const navigate = useNavigate();
  const today = toISODate();
  const [f, setF] = useState({ checkIn: '', checkOut: '', guests: '2' });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
    navigate(`/rooms?${q.toString()}`);
  };

  return (
    <form className="avail" onSubmit={submit} aria-label="Check availability">
      <div className="field">
        <label htmlFor="av-in">Check-in</label>
        <input id="av-in" type="date" min={today} value={f.checkIn} onChange={set('checkIn')} />
      </div>
      <div className="field">
        <label htmlFor="av-out">Check-out</label>
        <input id="av-out" type="date" min={f.checkIn || today} value={f.checkOut} onChange={set('checkOut')} />
      </div>
      <div className="field">
        <label htmlFor="av-guests">Guests</label>
        <select id="av-guests" value={f.guests} onChange={set('guests')}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'guest' : 'guests'}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn--gold">
        Check Availability
      </button>
    </form>
  );
}

export default function Home() {
  usePageTitle('');

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__rays" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Rameswaram · Tamil Nadu</p>
            <h1>
              A sacred stay, <span className="gold-text">wrapped in comfort</span>
            </h1>
            <p className="lead">
              {SITE.name} offers pilgrims and families a calm, secure place to rest on the holy island of Rameswaram.
            </p>
            <div className="hero__cta">
              <Link className="btn btn--gold" to="/rooms">
                Book a Room
              </Link>
              <Link className="btn btn--ghost" to="/about">
                Our Story
              </Link>
            </div>
            <ul className="hero__tags" aria-label="Our promise">
              <li>Comfort</li>
              <li>Security</li>
              <li>Devotion</li>
            </ul>
          </div>
          <div className="hero__logo">
            <img
              src="/logo-srth.jpg"
              width="900"
              height="960"
              alt="Swami Ramanatha Tourist Home logo: a golden Shivalinga resting on a lotus within a ring of flame petals"
            />
          </div>
        </div>
        <div className="container">
          <AvailabilityBar />
        </div>
      </section>

      {/* PILLARS */}
      <section className="section section--ivory">
        <div className="container">
          <SectionTitle
            eyebrow="Welcome"
            title="Rest well, in the shadow of the temple towers"
            sub="Whether you have come for darshan, a holy dip at Agni Theertham, or to simply see the island, we are a peaceful place to return to at the end of the day."
          />
          <div className="grid grid--4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="pillar">
                <span className="pillar__icon">
                  <Icon name={p.icon} size={30} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROOMS */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Accommodation"
            title="Rooms for every traveller"
            sub="From a quiet room for two to a spacious room for the whole family or pilgrim group."
          />
          <div className="grid grid--3">
            {ROOMS.slice(0, 3).map((r, i) => (
              <Reveal key={r.id} delay={i * 120} className="card card--flush">
                <Photo src={`/images/rooms/${r.id}.jpg`} alt={`${r.name} at ${SITE.name}`} label={r.name} ratio="4 / 3" />
                <div className="card__body">
                  <h3>{r.name}</h3>
                  <p className="meta">
                    <Icon name="users" size={16} /> Up to {r.guests} guests · {r.size}
                  </p>
                  <p>{r.desc}</p>
                  <Link to="/rooms" className="link-arrow">
                    View details <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="center">
            <Link to="/rooms" className="btn btn--ghost">
              See All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* NEARBY */}
      <section className="section section--deep">
        <div className="container">
          <SectionTitle
            eyebrow="Sacred Rameswaram"
            title="Places to visit on the holy island"
            sub="Temples, theerthams and sea views — the best of Rameswaram is close to where you will be resting."
          />
          <NearbyPlaces />
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Gallery" title="A glimpse of your stay" />
          <Reveal className="mosaic">
            {GALLERY.slice(0, 5).map((g) => (
              <Photo key={g.id} src={g.src} alt={g.label} label={g.label} />
            ))}
          </Reveal>
          <div className="center">
            <Link to="/gallery" className="btn btn--ghost">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
