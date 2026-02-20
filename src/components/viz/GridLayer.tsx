import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import { range } from 'd3-array';
import type { CoordinateTransform } from '@/lib/coordinates';
import { COLORS } from '@/lib/constants';

interface GridLayerProps {
  transform: CoordinateTransform;
  svgWidth: number;
  svgHeight: number;
  mathRange: number;
}

export function GridLayer({ transform, svgWidth, svgHeight, mathRange }: GridLayerProps) {
  const ticks = useMemo(() => {
    const scale = scaleLinear().domain([-mathRange, mathRange]).range([-mathRange, mathRange]);
    void scale;
    const majorTicks = range(-Math.ceil(mathRange), Math.ceil(mathRange) + 1, 1);
    const minorTicks = range(-Math.ceil(mathRange * 2), Math.ceil(mathRange * 2) + 1, 1).map(
      (n) => n * 0.5
    );
    return { majorTicks, minorTicks };
  }, [mathRange]);

  return (
    <g>
      {/* Minor grid lines */}
      {ticks.minorTicks.map((t) => {
        const vx = transform.mathToSVG(t, 0);
        const vy = transform.mathToSVG(0, t);
        const isOnMajor = Number.isInteger(t);
        if (isOnMajor) return null;
        return (
          <g key={`minor-${t}`}>
            <line
              x1={vx.x}
              y1={0}
              x2={vx.x}
              y2={svgHeight}
              stroke={COLORS.grid}
              strokeWidth={0.5}
            />
            <line
              x1={0}
              y1={vy.y}
              x2={svgWidth}
              y2={vy.y}
              stroke={COLORS.grid}
              strokeWidth={0.5}
            />
          </g>
        );
      })}
      {/* Major grid lines */}
      {ticks.majorTicks.map((t) => {
        if (t === 0) return null;
        const vx = transform.mathToSVG(t, 0);
        const vy = transform.mathToSVG(0, t);
        return (
          <g key={`major-${t}`}>
            <line
              x1={vx.x}
              y1={0}
              x2={vx.x}
              y2={svgHeight}
              stroke={COLORS.gridAccent}
              strokeWidth={0.5}
            />
            <line
              x1={0}
              y1={vy.y}
              x2={svgWidth}
              y2={vy.y}
              stroke={COLORS.gridAccent}
              strokeWidth={0.5}
            />
          </g>
        );
      })}
    </g>
  );
}
