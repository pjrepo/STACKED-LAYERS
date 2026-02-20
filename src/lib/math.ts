export interface Vector2D {
  x: number;
  y: number;
}

export function dotProduct(a: Vector2D, b: Vector2D): number {
  return a.x * b.x + a.y * b.y;
}

export function magnitude(v: Vector2D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

export function normalize(v: Vector2D): Vector2D {
  const mag = magnitude(v);
  if (mag === 0) return { x: 0, y: 0 };
  return { x: v.x / mag, y: v.y / mag };
}

export function scalarProjection(a: Vector2D, b: Vector2D): number {
  const magA = magnitude(a);
  if (magA === 0) return 0;
  return dotProduct(a, b) / magA;
}

export function vectorProjection(a: Vector2D, b: Vector2D): Vector2D {
  const magA = magnitude(a);
  if (magA === 0) return { x: 0, y: 0 };
  const scalar = dotProduct(a, b) / (magA * magA);
  return { x: a.x * scalar, y: a.y * scalar };
}

export function cosineSimilarity(a: Vector2D, b: Vector2D): number {
  const magProduct = magnitude(a) * magnitude(b);
  if (magProduct === 0) return 0;
  return dotProduct(a, b) / magProduct;
}

export function fromPolar(angleDeg: number, mag: number): Vector2D {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: mag * Math.cos(rad), y: mag * Math.sin(rad) };
}

export function angleBetween(a: Vector2D, b: Vector2D): number {
  const cos = cosineSimilarity(a, b);
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
}
