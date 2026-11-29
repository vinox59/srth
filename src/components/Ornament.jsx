// Small lotus divider used between headings and text.
export default function Ornament({ className = '' }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span />
      <svg viewBox="0 0 40 24" width="40" height="24" fill="currentColor">
        <path d="M20 2C14 8 12 14 20 22 28 14 26 8 20 2z" />
        <path d="M6 12c4-4 8-2 10 4-5 1-8 0-10-4z" opacity=".7" />
        <path d="M34 12c-4-4-8-2-10 4 5 1 8 0 10-4z" opacity=".7" />
      </svg>
      <span />
    </div>
  );
}
