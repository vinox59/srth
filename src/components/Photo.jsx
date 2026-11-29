import { useState } from 'react';
import Emblem from './Emblem.jsx';

// Shows a tasteful placeholder tile until the photo has loaded — and keeps it
// if the file doesn't exist — so the site looks finished before real photos
// are added, with no blank boxes or broken-image icons.
export default function Photo({ src, alt, label, ratio, className = '' }) {
  const [status, setStatus] = useState(src ? 'loading' : 'failed');
  return (
    <div className={`photo ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <div className="photo__ph" role={status === 'loaded' ? undefined : 'img'} aria-label={status === 'loaded' ? undefined : alt} aria-hidden={status === 'loaded' ? true : undefined}>
        <Emblem size={52} bg="#4d141b" />
        <span>{label || alt}</span>
        <small>Photo coming soon</small>
      </div>
      {src && status !== 'failed' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={status === 'loaded' ? 'is-loaded' : ''}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('failed')}
        />
      )}
    </div>
  );
}
