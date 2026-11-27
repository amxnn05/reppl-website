/** Concentric rings that slowly spread out, plus a few still arcs.
 *  The still arcs are one SVG, painted once. The moving rings are plain
 *  elements animated with transform and opacity only, so the compositor
 *  runs them without repainting the hero every frame. */
export function Ripple() {
  const rings = Array.from({ length: 6 });
  const arcs = [140, 220, 300, 380, 460];
  return (
    <div className="ripple" aria-hidden="true">
      <svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice">
        <g className="ripple-arcs">
          {arcs.map((r) => (
            <circle key={r} r={r} />
          ))}
          <line x1="-500" y1="0" x2="500" y2="0" />
          <line x1="0" y1="-500" x2="0" y2="500" />
        </g>
      </svg>
      <div className="ripple-rings">
        {rings.map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * -2}s` }} />
        ))}
      </div>
      <span className="ripple-core" />
    </div>
  );
}
