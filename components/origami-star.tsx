type Point = { x: number; y: number };

const CENTER: Point = { x: 20, y: 21 };

const starPoints: Point[] = Array.from({ length: 10 }, (_, index) => {
  const radius = index % 2 === 0 ? 18 : 8.5;
  const angle = (Math.PI / 5) * index - Math.PI / 2;
  return { x: CENTER.x + radius * Math.cos(angle), y: CENTER.y + radius * Math.sin(angle) };
});

const formatPoint = ({ x, y }: Point) => `${x.toFixed(2)} ${y.toFixed(2)}`;
const starOutline = `M${starPoints.map(formatPoint).join(' L')} Z`;
const foldLines = [1, 5, 9].map((index) => `M${formatPoint(CENTER)} L${formatPoint(starPoints[index])}`).join(' ');

export function OrigamiStar({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d={starOutline} fill={color} stroke="rgba(52, 49, 47, 0.25)" strokeWidth="0.8" strokeLinejoin="round" />
      <path d={foldLines} fill="none" stroke="rgba(52, 49, 47, 0.2)" strokeWidth="0.7" />
      <ellipse cx="15" cy="15" rx="3.6" ry="2" fill="rgba(255, 255, 255, 0.6)" transform="rotate(-30 15 15)" />
    </svg>
  );
}
