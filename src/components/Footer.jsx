import { Link } from 'react-router-dom';
import Emblem from './Emblem.jsx';
import Icon from './Icon.jsx';
import { NAV, SITE } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Emblem size={84} bg="#240609" />
          <h2 className="gold-text">{SITE.short}</h2>
          <p className="footer__name">{SITE.name}</p>
          <p className="footer__tag">{SITE.tagline}</p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul className="footer__list">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Visit &amp; Contact</h3>
          <ul className="footer__list footer__list--icons">
            <li>
              <Icon name="pin" size={18} />
              <span>
                {SITE.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <Icon name="phone" size={18} />
              <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} {SITE.name}, {SITE.city}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
