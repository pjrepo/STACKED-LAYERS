import { useMemo } from 'react';
import { createCoordinateTransform } from '@/lib/coordinates';
import { CANVAS_SIZE, MATH_RANGE, COLORS } from '@/lib/constants';
import type { Vector2D } from '@/lib/math';
import { GridLayer } from './GridLayer';
import { AxesLayer } from './AxesLayer';
import { VectorArrow } from './VectorArrow';
import { ProjectionLine } from './ProjectionLine';

interface VectorCanvasProps {
  vectorA: Vector2D;
  vectorB: Vector2D;
  projectionPoint: Vector2D;
  showProjection: boolean;
  showProjectionLabel?: boolean;
  size?: number;
}

export function VectorCanvas({
  vectorA,
  vectorB,
  projectionPoint,
  showProjection,
  showProjectionLabel = false,
  size = CANVAS_SIZE,
}: VectorCanvasProps) {
  const transform = useMemo(
    () => createCoordinateTransform(size, size, MATH_RANGE),
    [size]
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ background: COLORS.bg, display: 'block' }}
    >
      <GridLayer transform={transform} svgWidth={size} svgHeight={size} mathRange={MATH_RANGE} />
      <AxesLayer transform={transform} svgWidth={size} svgHeight={size} mathRange={MATH_RANGE} />
      <ProjectionLine
        vectorA={vectorA}
        vectorB={vectorB}
        projectionPoint={projectionPoint}
        transform={transform}
        visible={showProjection}
        showLabel={showProjectionLabel}
      />
      <VectorArrow
        start={{ x: 0, y: 0 }}
        end={vectorA}
        color={COLORS.vectorA}
        label="A"
        transform={transform}
        strokeWidth={2.5}
      />
      <VectorArrow
        start={{ x: 0, y: 0 }}
        end={vectorB}
        color={COLORS.vectorB}
        label="B"
        transform={transform}
        strokeWidth={2.5}
      />
    </svg>
  );
}
