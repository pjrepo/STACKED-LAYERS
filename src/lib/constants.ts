import type { Vector2D } from './math';

export const VECTOR_A_BASE: Vector2D = { x: 2, y: 1 };

export const CANVAS_SIZE = 480;
export const MATH_RANGE = 3.5;

export const INITIAL_ANGLE = 45;
export const INITIAL_MAGNITUDE = 1.5;

export const COLORS = {
  vectorA: '#22d3ee',
  vectorB: '#fb923c',
  projection: '#6b7280',
  projectionFill: 'rgba(107, 114, 128, 0.15)',
  grid: '#1a1a1a',
  gridAccent: '#252525',
  axis: '#2e2e2e',
  axisLabel: '#444444',
  bg: '#0a0a0a',
  readoutBg: '#111111',
  text: '#e5e7eb',
  muted: '#6b7280',
  correct: '#4ade80',
  incorrect: '#f87171',
} as const;
