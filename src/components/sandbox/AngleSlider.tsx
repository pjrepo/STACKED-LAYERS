'use client';

import { useDotProductStore } from '@/store/useDotProductStore';

export function AngleSlider() {
  const angle = useDotProductStore((s) => s.angle);
  const setAngle = useDotProductStore((s) => s.setAngle);
  const setHasInteracted = useDotProductStore((s) => s.setHasInteracted);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setAngle(Number(e.target.value));
    setHasInteracted();
  }

  return (
    <div className="control-row">
      <label className="control-label">
        <span className="control-name">θ</span>
        <span className="control-value mono">{angle > 0 ? '+' : ''}{angle}°</span>
      </label>
      <input
        type="range"
        min={-180}
        max={180}
        step={1}
        value={angle}
        onChange={handleChange}
        className="slider"
      />
    </div>
  );
}
