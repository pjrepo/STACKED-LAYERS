import { create } from 'zustand';
import { INITIAL_ANGLE, INITIAL_MAGNITUDE } from '@/lib/constants';

interface DotProductStore {
  // Sandbox controls
  angle: number;
  magnitude: number;
  normalized: boolean;
  hasInteracted: boolean;

  // Scroll narrative (separate from sandbox)
  scrollStage: 0 | 1 | 2 | 3;
  scrollAngle: number;
  scrollMagnitude: number;

  // Stage 3 quiz
  predictionChoice: number | null;
  predictionAnswered: boolean;

  // Actions
  setAngle: (angle: number) => void;
  setMagnitude: (magnitude: number) => void;
  setNormalized: (normalized: boolean) => void;
  setHasInteracted: () => void;
  setScrollStage: (stage: 0 | 1 | 2 | 3) => void;
  setScrollAngle: (angle: number) => void;
  setScrollMagnitude: (magnitude: number) => void;
  setPrediction: (choice: number) => void;
  reset: () => void;
}

const INITIAL_STATE = {
  angle: INITIAL_ANGLE,
  magnitude: INITIAL_MAGNITUDE,
  normalized: false,
  hasInteracted: false,
  scrollStage: 0 as const,
  scrollAngle: 20,
  scrollMagnitude: INITIAL_MAGNITUDE,
  predictionChoice: null,
  predictionAnswered: false,
};

export const useDotProductStore = create<DotProductStore>((set) => ({
  ...INITIAL_STATE,

  setAngle: (angle) => set({ angle }),
  setMagnitude: (magnitude) => set({ magnitude }),
  setNormalized: (normalized) => set({ normalized }),
  setHasInteracted: () => set({ hasInteracted: true }),
  setScrollStage: (stage) => set({ scrollStage: stage }),
  setScrollAngle: (scrollAngle) => set({ scrollAngle }),
  setScrollMagnitude: (scrollMagnitude) => set({ scrollMagnitude }),
  setPrediction: (choice) => set({ predictionChoice: choice, predictionAnswered: true }),
  reset: () => set({ ...INITIAL_STATE }),
}));
