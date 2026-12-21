// Illustrated strawberry sprig, drawn in brand colors.
// Swap for the brand-board PNG by replacing this component with <img src="/strawberries.png" />.
function Berry({ x, y, r = 1, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`}>
      <path d="M0 -14 C14 -14 18 -2 12 10 C8 18 3 24 0 24 C-3 24 -8 18 -12 10 C-18 -2 -14 -14 0 -14Z" fill="#D0605E" />
      <path d="M-6 -10 C-2 -6 -10 2 -10 -4Z" fill="#fff" opacity=".25" />
      {[[-6, -4], [2, -6], [7, 1], [-3, 4], [4, 9], [-7, 8], [0, 15], [-1, -1]].map(([sx, sy], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx="1" ry="1.6" fill="#FCD9D4" />
      ))}
      <path d="M0 -14 L-10 -20 L-4 -13 L-12 -10 L-2 -11 L0 -20 L2 -11 L12 -10 L4 -13 L10 -20Z" fill="#0C5209" />
    </g>
  );
}

function Leaf({ x, y, rot = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C10 -20 30 -22 40 -6 C30 8 10 8 0 0Z" fill="#1f6b1a" />
      <path d="M0 0 C14 -6 26 -8 40 -6" stroke="#0C5209" strokeWidth="1.4" fill="none" />
    </g>
  );
}

function Blossom({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-6" rx="4.5" ry="6" fill="#fff" stroke="#F4B3C5" transform={`rotate(${a})`} />
      ))}
      <circle r="3" fill="#e8c34a" />
    </g>
  );
}

export default function Strawberry({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 220 170" role="img" aria-label="Strawberry plant illustration">
      <path d="M20 110 C60 80 90 90 110 70 C130 90 160 80 200 110" stroke="#5c8f3a" strokeWidth="2" fill="none" />
      <Leaf x={70} y={70} rot={-150} s={1.1} />
      <Leaf x={110} y={60} rot={-95} s={1.2} />
      <Leaf x={150} y={70} rot={-30} s={1.1} />
      <Leaf x={95} y={78} rot={-125} s={0.9} />
      <Leaf x={128} y={78} rot={-55} s={0.9} />
      <Leaf x={24} y={108} rot={-160} s={0.6} />
      <Leaf x={196} y={108} rot={-20} s={0.6} />
      <Blossom x={88} y={66} />
      <Blossom x={140} y={58} />
      <Berry x={80} y={110} rot={-12} />
      <Berry x={112} y={118} r={1.15} />
      <Berry x={146} y={106} rot={14} />
      <Berry x={128} y={96} r={0.6} rot={8} />
    </svg>
  );
}
