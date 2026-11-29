import { usePageTitle } from '../hooks.js';
import { SITE } from '../data/site.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Photo from '../components/Photo.jsx';
import Emblem from '../components/Emblem.jsx';
import Icon from '../components/Icon.jsx';
import NearbyPlaces from '../components/NearbyPlaces.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

const MEANING = [
  {
    title: 'The Shivalinga — Devotion',
    text: 'At the centre of our emblem stands the Shivalinga, the heart of Rameswaram’s pilgrimage and the reason so many travel here.',
  },
  {
    title: 'The Lotus — Comfort',
    text: 'The lotus cradles it in purity and calm. It is our promise of a clean, restful place to stay.',
  },
  {
    title: 'The Ring & Flames — Security',
    text: 'A protective ring and a halo of lamp-flames surround it, standing for a safe, watchful and welcoming home.',
  },
];

const WHY = [
  'Clean, comfortable rooms',
  'A safe and secure stay',
  'Warm, helpful hospitality',
  'Rooms for couples, families and groups',
  'Easy to plan temple and sightseeing visits',
  'Straightforward booking and clear rates',
];

export default function About() {
  usePageTitle('About');

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Our Story"
        sub="A simple promise: a pilgrim’s stay should feel as peaceful as the journey itself."
      />

      {/* STORY */}
      <section className="section section--ivory">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Welcome to {SITE.short}</p>
            <h2>A home away from home on the holy island</h2>
            <p>
              {SITE.name} was created for the people who travel to Rameswaram — pilgrims arriving for darshan, families
              marking an important ritual, and travellers coming to see the island’s sea, temples and skies.
            </p>
            <p>
              We keep things simple and sincere: clean rooms, honest hospitality, and a safe place to rest after a long
              day. Our team understands pilgrim routines, early mornings and the rhythm of the island, and we are always
              glad to help you plan your visit.
            </p>
            <p>Come as a guest; leave as family.</p>
          </Reveal>
          <Reveal delay={150}>
            <Photo src="/images/property/front-view.jpg" alt={`${SITE.name} building`} label="Our Home" ratio="4 / 5" />
          </Reveal>
        </div>
      </section>

      {/* EMBLEM */}
      <section className="section section--deep">
        <div className="container">
          <SectionTitle
            eyebrow="Our Emblem"
            title="Comfort, Security, Devotion"
            sub="Every part of our logo carries a meaning."
          />
          <div className="emblem-split">
            <Reveal className="emblem-split__art">
              <Emblem size={300} bg="#240609" title={`${SITE.short} emblem`} />
            </Reveal>
            <div className="emblem-split__list">
              {MEANING.map((m, i) => (
                <Reveal key={m.title} delay={i * 120} className="meaning">
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Why Stay With Us" title="What guests can expect" />
          <ul className="why">
            {WHY.map((w, i) => (
              <Reveal as="li" key={w} delay={(i % 3) * 100}>
                <span className="why__tick">
                  <Icon name="check" size={18} />
                </span>
                {w}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* NEARBY */}
      <section className="section section--deep">
        <div className="container">
          <SectionTitle
            eyebrow="Around Rameswaram"
            title="Sacred places nearby"
            sub="Let us help you plan temple visits, sea views and day trips."
          />
          <NearbyPlaces />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
