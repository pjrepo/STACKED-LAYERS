'use client';

import { useScrollVectorGeometry } from '@/hooks/useVectorGeometry';

export function Stage2Caption() {
  const { dotProductValue, magnitudeB } = useScrollVectorGeometry();

  return (
    <div className="stage-caption">
      <p className="section-label">02 — magnitude</p>
      <p className="caption-label">A · B</p>
      <p className="caption-value">{dotProductValue.toFixed(2)}</p>
      <p className="caption-sub" style={{ marginTop: '0.5rem' }}>
        |B| = {magnitudeB.toFixed(2)}
      </p>
    </div>
  );
}
