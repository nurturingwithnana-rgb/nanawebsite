// Two watercolor-style olive branches curving up from the center, with a
// script caption between them (like a hand-painted family portrait).
const greens = ['#3f6b35', '#5c8a4c', '#7fa36b', '#2f5a28', '#6e9a5a'];

// Point and angle along a quadratic curve
function at(p0, p1, p2, t) {
  const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0];
  const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1];
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return [x, y, (Math.atan2(dy, dx) * 180) / Math.PI];
}

function Branch({ flip }) {
  const p0 = [205, 150];
  const p1 = [90, 150];
  const p2 = [14, 34];
  const leaves = [];
  const n = 13;
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1);
    const [x, y, a] = at(p0, p1, p2, t);
    const side = i % 2 ? 1 : -1;
    const size = 1 - t * 0.35;
    leaves.push(
      <ellipse
        key={i}
        cx={0}
        cy={0}
        rx={21 * size}
        ry={7.6 * size}
        fill={greens[i % greens.length]}
        opacity={0.72 + (i % 3) * 0.08}
        transform={`translate(${x} ${y}) rotate(${a + side * 48}) translate(${18 * size} 0)`}
      />
    );
  }
  const [tx, ty, ta] = at(p0, p1, p2, 1);
  return (
    <g transform={flip ? 'translate(600 0) scale(-1 1)' : undefined}>
      <path
        d={`M${p0} Q${p1} ${p2}`}
        fill="none"
        stroke="#4d7a3f"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity=".85"
      />
      {leaves}
      <ellipse
        cx={0}
        cy={0}
        rx={18}
        ry={6.8}
        fill={greens[1]}
        opacity=".8"
        transform={`translate(${tx} ${ty}) rotate(${ta}) translate(10 0)`}
      />
    </g>
  );
}

export default function OliveBranches({ caption = 'Our Family', className = '' }) {
  return (
    <div className={`olive ${className}`}>
      <svg viewBox="0 0 600 170" aria-hidden="true">
        <defs>
          {/* soft, uneven edges like paint on paper */}
          <filter id="olive-paint" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" />
          </filter>
        </defs>
        <g filter="url(#olive-paint)">
          <Branch />
          <Branch flip />
        </g>
      </svg>
      <span className="olive__caption">{caption}</span>
    </div>
  );
}
