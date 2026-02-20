'use client';

import { useDotProductStore } from '@/store/useDotProductStore';
import { useVectorGeometry } from '@/hooks/useVectorGeometry';
import { VectorCanvas } from '@/components/viz/VectorCanvas';
import { Controls } from './Controls';
import { DotProductReadout } from './DotProductReadout';

export function Sandbox() {
  const hasInteracted = useDotProductStore((s) => s.hasInteracted);
  const { vectorA, vectorB, projectionPoint } = useVectorGeometry();

  return (
    <section className="sandbox-section" aria-label="Interactive sandbox">
      <div className="sandbox-header">
        <h2 className="sandbox-title">sandbox</h2>
        <p className="sandbox-subtitle">touch a variable. feel the change.</p>
      </div>

      <div className="sandbox-layout">
        <Controls />
        <div className="sandbox-canvas-area">
          <VectorCanvas
            vectorA={vectorA}
            vectorB={vectorB}
            projectionPoint={projectionPoint}
            showProjection={hasInteracted}
            showProjectionLabel={hasInteracted}
            size={460}
          />
        </div>
        <DotProductReadout />
      </div>
    </section>
  );
}
