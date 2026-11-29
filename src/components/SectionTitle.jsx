import Ornament from './Ornament.jsx';
import Reveal from './Reveal.jsx';

export default function SectionTitle({ eyebrow, title, sub }) {
  return (
    <Reveal className="title">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      <Ornament />
      {sub && <p className="title__sub">{sub}</p>}
    </Reveal>
  );
}
