import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { SITE } from '../data/site.js';

export default function CtaBanner() {
  return (
    <section className="cta">
      <Reveal className="container cta__inner">
        <div>
          <h2>Plan your stay in Rameswaram</h2>
          <p>Tell us your dates and we will keep a comfortable room ready for you and your family.</p>
        </div>
        <div className="cta__actions">
          <Link className="btn btn--dark" to="/rooms">
            Book a Room
          </Link>
          <a className="btn btn--outline-dark" href={`tel:${SITE.phoneHref}`}>
            <Icon name="phone" size={18} /> Call Us
          </a>
          <a className="btn btn--outline-dark" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
            <Icon name="chat" size={18} /> WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
