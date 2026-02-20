'use client';

import { useDotProductStore } from '@/store/useDotProductStore';

export function MagnitudeSlider() {
  const magnitude = useDotProductStore((s) => s.magnitude);
  const normalized = useDotProductStore((s) => s.normalized);
  const setMagnitude = useDotProductStore((s) => s.setMagnitude);
  const setHasInteracted = useDotProductStore((s) => s.setHasInteracted);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setMagnitude(Number(e.target.value));
    setHasInteracted();
  }

  return (
    <div
      className="control-row"
      style={{
        opacity: normalized ? 0.3 : 1,
        pointerEvents: normalized ? 'none' : 'auto',
        transition: 'opacity 0.2s ease',
      }}
    >
      <label className="control-label">
        <span className="control-name">|B|</span>
        <span className="control-value mono">{magnitude.toFixed(2)}</span>
      </label>
      <input
        type="range"
        min={0.1}
        max={3.0}
        step={0.05}
        value={magnitude}
        onChange={handleChange}
        disabled={normalized}
        className="slider"
      />
    </div>
  );
}
