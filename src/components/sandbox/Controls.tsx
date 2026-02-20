'use client';

import { useDotProductStore } from '@/store/useDotProductStore';
import { AngleSlider } from './AngleSlider';
import { MagnitudeSlider } from './MagnitudeSlider';
import { NormalizeToggle } from './NormalizeToggle';

export function Controls() {
  const reset = useDotProductStore((s) => s.reset);

  return (
    <div className="controls-panel">
      <p className="controls-title">controls</p>
      <AngleSlider />
      <MagnitudeSlider />
      <NormalizeToggle />
      <button className="reset-btn" onClick={reset}>
        reset
      </button>
    </div>
  );
}
