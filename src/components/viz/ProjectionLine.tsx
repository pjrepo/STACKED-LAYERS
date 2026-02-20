import type { CoordinateTransform } from '@/lib/coordinates';
import type { Vector2D } from '@/lib/math';
import { COLORS } from '@/lib/constants';

interface ProjectionLineProps {
  vectorA: Vector2D;
  vectorB: Vector2D;
  projectionPoint: Vector2D;
  transform: CoordinateTransform;
  visible: boolean;
  showLabel?: boolean;
}

function RightAngleMark({
  foot,
  dirA,
  size = 8,
}: {
  foot: { x: number; y: number };
  dirA: { x: number; y: number };
  size?: number;
}) {
  const { x, y } = foot;
  // Compute perpendicular direction: rotate dirA by 90°
  const magA = Math.sqrt(dirA.x * dirA.x + dirA.y * dirA.y);
  if (magA === 0) return null;
  const ua = { x: dirA.x / magA, y: dirA.y / magA };
  const perp = { x: -ua.y, y: ua.x };

  const p1 = { x: x + ua.x * size, y: y + ua.y * size };
  const corner = { x: x + ua.x * size + perp.x * size, y: y + ua.y * size + perp.y * size };
  const p2 = { x: x + perp.x * size, y: y + perp.y * size };

  return (
    <polyline
      points={`${p1.x},${p1.y} ${corner.x},${corner.y} ${p2.x},${p2.y}`}
      fill="none"
      stroke={COLORS.projection}
      strokeWidth={1}
    />
  );
}

export function ProjectionLine({
  vectorA,
  vectorB,
  projectionPoint,
  transform,
  visible,
  showLabel = false,
}: ProjectionLineProps) {
  if (!visible) return null;

  const svgB = transform.mathToSVG(vectorB.x, vectorB.y);
  const svgProj = transform.mathToSVG(projectionPoint.x, projectionPoint.y);

  // SVG direction of A (for right-angle mark orientation)
  const svgOrigin = transform.mathToSVG(0, 0);
  const svgA = transform.mathToSVG(vectorA.x, vectorA.y);
  const dirA = { x: svgA.x - svgOrigin.x, y: svgA.y - svgOrigin.y };

  return (
    <g>
      {/* Dashed perpendicular line from B tip to projection foot */}
      <line
        x1={svgB.x}
        y1={svgB.y}
        x2={svgProj.x}
        y2={svgProj.y}
        stroke={COLORS.projection}
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />

      {/* Right-angle mark at projection foot */}
      <RightAngleMark foot={svgProj} dirA={dirA} size={7} />

      {/* Small dot at projection foot */}
      <circle cx={svgProj.x} cy={svgProj.y} r={2.5} fill={COLORS.projection} />

      {/* Label: only shown after full interaction */}
      {showLabel && (
        <text
          x={svgProj.x + 10}
          y={svgProj.y - 10}
          fontSize={10}
          fill={COLORS.projection}
          fontFamily="var(--font-mono)"
        >
          proj
        </text>
      )}
    </g>
  );
}
