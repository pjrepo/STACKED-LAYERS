'use client';

import { useDotProductStore } from '@/store/useDotProductStore';
import { useScrollVectorGeometry } from '@/hooks/useVectorGeometry';
import { VectorCanvas } from '@/components/viz/VectorCanvas';
import { Stage1Caption } from './stages/Stage1Caption';
import { Stage2Caption } from './stages/Stage2Caption';
import { Stage3Prompt } from './stages/Stage3Prompt';

export function StickyPanel() {
  const scrollStage = useDotProductStore((s) => s.scrollStage);
  const { vectorA, vectorB, projectionPoint } = useScrollVectorGeometry();

  return (
    <div className="sticky-panel">
      <div className="sticky-panel__title">
        <p className="module-eyebrow">prerequisites</p>
        <h1 className="module-heading">Dot Product as Similarity</h1>
      </div>

      <div className="sticky-panel__canvas">
        <VectorCanvas
          vectorA={vectorA}
          vectorB={vectorB}
          projectionPoint={projectionPoint}
          showProjection={false}
          size={440}
        />
      </div>

      <div
        className="sticky-panel__caption"
        style={{
          opacity: scrollStage >= 0 ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        {scrollStage === 0 && (
          <div className="stage-caption">
            <p className="section-label">dot product</p>
            <p className="caption-label">A · B</p>
            <p className="caption-value caption-value--dim">?</p>
          </div>
        )}
        {scrollStage === 1 && <Stage1Caption />}
        {scrollStage === 2 && <Stage2Caption />}
        {scrollStage === 3 && <Stage3Prompt />}
      </div>
    </div>
  );
}
