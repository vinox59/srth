import { useId } from 'react';

// The SRTH emblem (Shivalinga on a lotus inside a ring of flame petals) as an
// inline SVG. `bg` is the colour of the surface it sits on (used for the
// cut-out lines between petals).
const OUTER = Array.from({ length: 15 }, (_, i) => -94.5 + i * 13.5);
const EP = 'M425 868 C 330 868 260 800 232 708 C 300 706 360 740 395 790 C 415 820 425 845 425 868 Z';
const IP = 'M440 856 C 380 838 335 775 318 706 C 372 712 412 742 430 778 C 442 803 442 830 440 856 Z';
const SP = 'M286 893 C 330 884 366 870 396 852 C 402 878 398 900 384 914 C 346 916 308 908 286 893 Z';
const CP = 'M450 693 C 420 733 405 780 415 830 C 430 845 445 850 450 850 C 455 850 470 845 485 830 C 495 780 480 733 450 693 Z';
const BP = 'M450 944 C 408 928 386 906 392 886 C 402 862 438 864 450 884 C 462 864 498 862 508 886 C 514 906 492 928 450 944 Z';
const MIRROR = 'translate(900 0) scale(-1 1)';

export default function Emblem({ size = 120, bg = '#3a0d12', title, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const gold = `gold${uid}`;
  const linga = `linga${uid}`;
  const petal = `petal${uid}`;
  const clip = `clip${uid}`;
  return (
    <svg
      viewBox="100 240 700 720"
      width={size}
      height={(size * 720) / 700}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={gold} gradientUnits="userSpaceOnUse" x1="140" y1="300" x2="760" y2="950">
          <stop offset="0" stopColor="#c9a23f" />
          <stop offset="0.45" stopColor="#f3e29b" />
          <stop offset="1" stopColor="#b8893a" />
        </linearGradient>
        <linearGradient id={linga} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b8893a" />
          <stop offset="0.5" stopColor="#f3e29b" />
          <stop offset="1" stopColor="#b8893a" />
        </linearGradient>
        <path id={petal} d="M0 -34 C 5 -24 19 -12 19 6 A19 19 0 0 1 -19 6 C -19 -12 -5 -24 0 -34 Z" />
        <clipPath id={clip}>
          {OUTER.map((a) => (
            <use key={`o${a}`} href={`#${petal}`} transform={`translate(450 584) rotate(${a}) translate(0 -300)`} />
          ))}
          {OUTER.map((a) => (
            <use key={`i${a}`} href={`#${petal}`} transform={`translate(450 584) rotate(${a}) translate(0 -165) scale(0.62)`} />
          ))}
        </clipPath>
      </defs>

      <rect x="100" y="240" width="700" height="720" fill={`url(#${gold})`} clipPath={`url(#${clip})`} />
      <path d="M246 700 A235 235 0 1 1 654 700" fill="none" stroke={`url(#${gold})`} strokeWidth="28" />
      <path d="M362 710 V552 A86.5 86.5 0 0 1 535 552 V710 Z" fill={`url(#${linga})`} />
      <g stroke={bg} strokeWidth="12" strokeLinecap="round" fill="none">
        <path d="M394 573 H506" />
        <path d="M394 632 H506" />
        <path d="M394 603 H424" />
        <path d="M476 603 H506" />
      </g>
      <circle cx="450" cy="603" r="12" fill={bg} />
      <path d="M340 946 V934 Q340 927 347 927 H553 Q560 927 560 934 V946 Z" fill={`url(#${gold})`} />
      <g fill={`url(#${gold})`} stroke={bg} strokeWidth="9" strokeLinejoin="round">
        <path d={EP} />
        <path d={EP} transform={MIRROR} />
        <path d={IP} />
        <path d={IP} transform={MIRROR} />
        <path d={CP} />
        <path d={SP} />
        <path d={SP} transform={MIRROR} />
        <path d={BP} />
      </g>
      <path d="M450 890 C 437 902 437 920 450 934 C 463 920 463 902 450 890 Z" fill="none" stroke={bg} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}
