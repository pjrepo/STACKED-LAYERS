'use client';

import { useDotProductStore } from '@/store/useDotProductStore';
import { useVectorGeometry } from '@/hooks/useVectorGeometry';

export function DotProductReadout() {
  const hasInteracted = useDotProductStore((s) => s.hasInteracted);
  const normalized = useDotProductStore((s) => s.normalized);
  const { dotProductValue, magnitudeA, magnitudeB, cosineTheta, scalarProj } = useVectorGeometry();

  return (
    <div className="readout-panel">
      <table className="readout-table">
        <tbody>
          <tr>
            <td className="readout-key">A · B</td>
            <td className="readout-eq">=</td>
            <td className="readout-val mono">{dotProductValue.toFixed(3)}</td>
          </tr>
          {!normalized && (
            <>
              <tr>
                <td className="readout-key">|A|</td>
                <td className="readout-eq">=</td>
                <td className="readout-val mono">{magnitudeA.toFixed(3)}</td>
              </tr>
              <tr>
                <td className="readout-key">|B|</td>
                <td className="readout-eq">=</td>
                <td className="readout-val mono">{magnitudeB.toFixed(3)}</td>
              </tr>
            </>
          )}
          <tr>
            <td className="readout-key">cos θ</td>
            <td className="readout-eq">=</td>
            <td className="readout-val mono">{cosineTheta.toFixed(3)}</td>
          </tr>
          {hasInteracted && !normalized && (
            <>
              <tr className="readout-divider">
                <td colSpan={3}></td>
              </tr>
              <tr>
                <td className="readout-key readout-key--dim">|A| × proj</td>
                <td className="readout-eq">=</td>
                <td className="readout-val mono">{(magnitudeA * scalarProj).toFixed(3)}</td>
              </tr>
            </>
          )}
        </tbody>
      </table>

      {hasInteracted && !normalized && (
        <div className="readout-insight">
          <span className="readout-insight__text">
            A·B = |A| × projection of B onto A
          </span>
        </div>
      )}

      {normalized && (
        <div className="readout-insight readout-insight--cosine">
          <span className="readout-insight__text">
            magnitude removed — A·B = cos θ
          </span>
        </div>
      )}
    </div>
  );
}
