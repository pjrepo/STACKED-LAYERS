import type { CoordinateTransform } from '@/lib/coordinates';
import type { Vector2D } from '@/lib/math';

interface VectorArrowProps {
  start: Vector2D;
  end: Vector2D;
  color: string;
  label?: string;
  transform: CoordinateTransform;
  strokeWidth?: number;
  opacity?: number;
}

function computeArrowhead(
  start: { x: number; y: number },
  end: { x: number; y: number },
  arrowLen = 10,
  arrowAngleDeg = 22
): { points: string; lineEnd: { x: number; y: number } } | null {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 2) return null;

  const angle = Math.atan2(dy, dx);
  const rad = (arrowAngleDeg * Math.PI) / 180;

  // Shorten line so it doesn't poke through the arrowhead
  const lineEnd = {
    x: end.x - (arrowLen * 0.85 * dx) / len,
    y: end.y - (arrowLen * 0.85 * dy) / len,
  };

  const lx = end.x - arrowLen * Math.cos(angle - rad);
  const ly = end.y - arrowLen * Math.sin(angle - rad);
  const rx = end.x - arrowLen * Math.cos(angle + rad);
  const ry = end.y - arrowLen * Math.sin(angle + rad);

  return {
    points: `${end.x},${end.y} ${lx},${ly} ${rx},${ry}`,
    lineEnd,
  };
}

export function VectorArrow({
  start,
  end,
  color,
  label,
  transform,
  strokeWidth = 2,
  opacity = 1,
}: VectorArrowProps) {
  const svgStart = transform.mathToSVG(start.x, start.y);
  const svgEnd = transform.mathToSVG(end.x, end.y);

  const arrow = computeArrowhead(svgStart, svgEnd);

  if (!arrow) return null;

  // Place label perpendicular to vector, offset to the left of direction
  const dx = svgEnd.x - svgStart.x;
  const dy = svgEnd.y - svgStart.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  const perpX = len > 0 ? (-dy / len) * 14 : 0;
  const perpY = len > 0 ? (dx / len) * 14 : 0;
  const midX = (svgStart.x + svgEnd.x) / 2 + perpX;
  const midY = (svgStart.y + svgEnd.y) / 2 + perpY;

  return (
    <g opacity={opacity}>
      <line
        x1={svgStart.x}
        y1={svgStart.y}
        x2={arrow.lineEnd.x}
        y2={arrow.lineEnd.y}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon points={arrow.points} fill={color} stroke="none" />
      {label && (
        <text
          x={midX}
          y={midY}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={13}
          fontWeight="600"
          fill={color}
          fontFamily="var(--font-mono)"
        >
          {label}
        </text>
      )}
    </g>
  );
}
