'use client';

import { useDotProductStore } from '@/store/useDotProductStore';

export function NormalizeToggle() {
  const normalized = useDotProductStore((s) => s.normalized);
  const setNormalized = useDotProductStore((s) => s.setNormalized);
  const setHasInteracted = useDotProductStore((s) => s.setHasInteracted);

  function handleToggle() {
    setNormalized(!normalized);
    setHasInteracted();
  }

  return (
    <div className="control-row control-row--toggle">
      <div className="toggle-text">
        <span className="control-name">Normalize B</span>
        <span className="control-sub">cosine similarity mode</span>
      </div>
      <button
        role="switch"
        aria-checked={normalized}
        onClick={handleToggle}
        className={`toggle-switch ${normalized ? 'toggle-switch--on' : ''}`}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}
