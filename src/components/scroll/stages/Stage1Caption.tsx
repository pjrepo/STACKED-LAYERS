'use client';

import { useScrollVectorGeometry } from '@/hooks/useVectorGeometry';

export function Stage1Caption() {
  const { dotProductValue } = useScrollVectorGeometry();

  return (
    <div className="stage-caption">
      <p className="section-label">01 — direction</p>
      <p className="caption-label">A · B</p>
      <p
        className="caption-value"
        style={{
          color: dotProductValue < 0 ? '#f87171' : dotProductValue === 0 ? '#6b7280' : '#e5e7eb',
        }}
      >
        {dotProductValue.toFixed(2)}
      </p>
    </div>
  );
}
