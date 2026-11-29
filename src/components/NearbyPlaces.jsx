import Reveal from './Reveal.jsx';
import { NEARBY } from '../data/site.js';

export default function NearbyPlaces() {
  return (
    <div className="places">
      {NEARBY.map((p, i) => (
        <Reveal key={p.name} delay={(i % 3) * 100} className="place">
          <span className="place__no">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
