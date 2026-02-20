import { useMemo } from 'react';
import { range } from 'd3-array';
import type { CoordinateTransform } from '@/lib/coordinates';
import { COLORS } from '@/lib/constants';

interface AxesLayerProps {
  transform: CoordinateTransform;
  svgWidth: number;
  svgHeight: number;
  mathRange: number;
}

export function AxesLayer({ transform, svgWidth, svgHeight, mathRange }: AxesLayerProps) {
  const origin = useMemo(() => transform.mathToSVG(0, 0), [transform]);
  const ticks = useMemo(
    () => range(-Math.floor(mathRange), Math.floor(mathRange) + 1, 1).filter((t) => t !== 0),
    [mathRange]
  );

  const tickLen = 4;

  return (
    <g>
      {/* X axis */}
      <line x1={0} y1={origin.y} x2={svgWidth} y2={origin.y} stroke={COLORS.axis} strokeWidth={1} />
      {/* Y axis */}
      <line x1={origin.x} y1={0} x2={origin.x} y2={svgHeight} stroke={COLORS.axis} strokeWidth={1} />

      {/* Tick marks + labels */}
      {ticks.map((t) => {
        const xPos = transform.mathToSVG(t, 0);
        const yPos = transform.mathToSVG(0, t);
        return (
          <g key={`tick-${t}`}>
            {/* X tick */}
            <line
              x1={xPos.x}
              y1={origin.y - tickLen}
              x2={xPos.x}
              y2={origin.y + tickLen}
              stroke={COLORS.axis}
              strokeWidth={1}
            />
            <text
              x={xPos.x}
              y={origin.y + 16}
              textAnchor="middle"
              fontSize={9}
              fill={COLORS.axisLabel}
              fontFamily="var(--font-mono)"
            >
              {t}
            </text>
            {/* Y tick */}
            <line
              x1={origin.x - tickLen}
              y1={yPos.y}
              x2={origin.x + tickLen}
              y2={yPos.y}
              stroke={COLORS.axis}
              strokeWidth={1}
            />
            <text
              x={origin.x - 12}
              y={yPos.y + 3}
              textAnchor="end"
              fontSize={9}
              fill={COLORS.axisLabel}
              fontFamily="var(--font-mono)"
            >
              {t}
            </text>
          </g>
        );
      })}

      {/* Axis labels */}
      <text
        x={svgWidth - 8}
        y={origin.y - 8}
        textAnchor="end"
        fontSize={10}
        fill={COLORS.muted}
        fontFamily="var(--font-mono)"
      >
        x
      </text>
      <text
        x={origin.x + 8}
        y={12}
        textAnchor="start"
        fontSize={10}
        fill={COLORS.muted}
        fontFamily="var(--font-mono)"
      >
        y
      </text>
    </g>
  );
}
