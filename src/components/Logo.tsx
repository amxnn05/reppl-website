/** rippl's glyph: a ring with a drop inside, in the current text colour. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="262 262 500 500" aria-hidden="true">
      <g fill="currentColor">
        <path
          fillRule="evenodd"
          d="M512 262a250 250 0 1 1 0 500a250 250 0 1 1 0-500zM488 328a160 160 0 1 0 0.1 0z"
        />
        <circle cx="470" cy="470" r="90" />
      </g>
    </svg>
  );
}
