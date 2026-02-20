export interface CoordinateTransform {
  mathToSVG: (mx: number, my: number) => { x: number; y: number };
  svgToMath: (sx: number, sy: number) => { x: number; y: number };
  scale: number;
}

export function createCoordinateTransform(
  svgWidth: number,
  svgHeight: number,
  mathRange: number
): CoordinateTransform {
  const scale = Math.min(svgWidth, svgHeight) / 2 / mathRange;
  const cx = svgWidth / 2;
  const cy = svgHeight / 2;

  return {
    scale,
    mathToSVG: (mx, my) => ({
      x: cx + mx * scale,
      y: cy - my * scale,
    }),
    svgToMath: (sx, sy) => ({
      x: (sx - cx) / scale,
      y: -((sy - cy) / scale),
    }),
  };
}
