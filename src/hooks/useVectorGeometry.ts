import { useMemo } from 'react';
import { useDotProductStore } from '@/store/useDotProductStore';
import {
  fromPolar,
  dotProduct,
  magnitude,
  vectorProjection,
  cosineSimilarity,
  normalize,
  scalarProjection,
  type Vector2D,
} from '@/lib/math';
import { VECTOR_A_BASE } from '@/lib/constants';

export interface VectorGeometry {
  vectorA: Vector2D;
  vectorB: Vector2D;
  dotProductValue: number;
  magnitudeA: number;
  magnitudeB: number;
  cosineTheta: number;
  projectionPoint: Vector2D;
  scalarProj: number;
}

export function useVectorGeometry(): VectorGeometry {
  const angle = useDotProductStore((s) => s.angle);
  const mag = useDotProductStore((s) => s.magnitude);
  const normalized = useDotProductStore((s) => s.normalized);

  return useMemo(() => {
    const vectorA = VECTOR_A_BASE;
    let vectorB = fromPolar(angle, mag);
    if (normalized) {
      vectorB = normalize(vectorB);
    }

    const dp = dotProduct(vectorA, vectorB);
    const magA = magnitude(vectorA);
    const magB = magnitude(vectorB);
    const cosTheta = cosineSimilarity(vectorA, vectorB);
    const projPoint = vectorProjection(vectorA, vectorB);
    const scalarProj = scalarProjection(vectorA, vectorB);

    return {
      vectorA,
      vectorB,
      dotProductValue: dp,
      magnitudeA: magA,
      magnitudeB: magB,
      cosineTheta: cosTheta,
      projectionPoint: projPoint,
      scalarProj,
    };
  }, [angle, mag, normalized]);
}

export function useScrollVectorGeometry(): VectorGeometry {
  const scrollAngle = useDotProductStore((s) => s.scrollAngle);
  const scrollMagnitude = useDotProductStore((s) => s.scrollMagnitude);

  return useMemo(() => {
    const vectorA = VECTOR_A_BASE;
    const vectorB = fromPolar(scrollAngle, scrollMagnitude);

    const dp = dotProduct(vectorA, vectorB);
    const magA = magnitude(vectorA);
    const magB = magnitude(vectorB);
    const cosTheta = cosineSimilarity(vectorA, vectorB);
    const projPoint = vectorProjection(vectorA, vectorB);
    const scalarProj = scalarProjection(vectorA, vectorB);

    return {
      vectorA,
      vectorB,
      dotProductValue: dp,
      magnitudeA: magA,
      magnitudeB: magB,
      cosineTheta: cosTheta,
      projectionPoint: projPoint,
      scalarProj,
    };
  }, [scrollAngle, scrollMagnitude]);
}
