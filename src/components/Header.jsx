import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Emblem from './Emblem.jsx';
import { NAV, SITE } from '../data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="header">
      <div className="container header__bar">
        <Link to="/" className="brand" aria-label={`${SITE.name} — home`}>
          <Emblem size={46} bg="#240609" />
          <span className="brand__text">
            <b>{SITE.short}</b>
            <small>Tourist Home · {SITE.city}</small>
          </span>
        </Link>

        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) => (isActive ? 'nav__link is-active' : 'nav__link')}
            >
              {n.label}
            </NavLink>
          ))}
          <Link to="/rooms" className="btn btn--gold btn--sm nav__cta">
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
