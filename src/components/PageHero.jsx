import { Link } from 'react-router-dom';
import Ornament from './Ornament.jsx';

export default function PageHero({ title, eyebrow, sub }) {
  return (
    <section className="pagehero">
      <div className="container">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="gold-text">{title}</h1>
        <Ornament />
        {sub && <p className="pagehero__sub">{sub}</p>}
      </div>
    </section>
  );
}
