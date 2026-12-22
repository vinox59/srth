import { useCallback, useState } from 'react';
import { GALLERY } from '../data/site.js';
import { usePageTitle } from '../hooks.js';
import PageHero from '../components/PageHero.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { useEffect } from 'react';

const CATS = ['All', 'Videos', 'Rooms', 'Property', 'Rameswaram'];

function Lightbox({ items, index, onClose, onNav }) {
  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onNav]);

  const g = items[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={g.label} onClick={onClose}>
      <button type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Close" autoFocus>
        <Icon name="close" />
      </button>
      <button
        type="button"
        className="lightbox__btn lightbox__prev"
        onClick={(e) => {
          e.stopPropagation();
          onNav(-1);
        }}
        aria-label="Previous photo"
      >
        <Icon name="arrow" className="flip" />
      </button>
      <figure className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        {g.type === 'video' ? (
          <video className="lightbox__video" src={g.src} controls autoPlay playsInline>
            Your browser does not support the video tag.
          </video>
        ) : (
          <Photo src={g.src} alt={g.label} label={g.label} ratio="4 / 3" />
        )}
        <figcaption>
          {g.label} · {index + 1} / {items.length}
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox__btn lightbox__next"
        onClick={(e) => {
          e.stopPropagation();
          onNav(1);
        }}
        aria-label="Next photo"
      >
        <Icon name="arrow" />
      </button>
    </div>
  );
}

export default function Gallery() {
  usePageTitle('Gallery');
  const [cat, setCat] = useState('All');
  const [index, setIndex] = useState(null);
  const items = GALLERY.filter((g) => cat === 'All' || g.cat === cat);

  const close = useCallback(() => setIndex(null), []);
  const nav = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments & Spaces" sub="Our rooms, our home and the sacred island around us." />

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter photos">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip-btn ${cat === c ? 'is-active' : ''}`}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="gallery">
            {items.map((g, i) => (
              <button
                key={g.id}
                type="button"
                className={`gallery__item ${i % 5 === 0 ? 'tall' : ''} ${i % 7 === 3 ? 'wide' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Open photo: ${g.label}`}
              >
                {g.type === 'video' ? (
                  <video className="gallery__video" src={g.src} muted preload="metadata" playsInline />
                ) : (
                  <Photo src={g.src} alt={g.label} label={g.label} />
                )}
                <span className="gallery__cap">{g.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {index !== null && <Lightbox items={items} index={index} onClose={close} onNav={nav} />}
      <CtaBanner />
    </>
  );
}
