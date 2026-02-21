'use client';

import { useState } from 'react';
import { useDotProductStore } from '@/store/useDotProductStore';
import { useScrollVectorGeometry } from '@/hooks/useVectorGeometry';

const CHOICES = [
  { label: '×2', description: 'doubles', correct: true },
  { label: 'same', description: 'unchanged', correct: false },
  { label: '×0.5', description: 'halves', correct: false },
];

export function Stage3Prompt() {
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const setPrediction = useDotProductStore((s) => s.setPrediction);
  const { dotProductValue } = useScrollVectorGeometry();

  function handleChoice(index: number) {
    if (answered) return;
    setAnswered(true);
    setSelected(index);
    setPrediction(index);
  }

  return (
    <div className="stage-caption stage-caption--wide">
      <p className="section-label">03 — predict</p>
      <p className="caption-question">If B doubles in length, what happens to A · B?</p>
      <div className="prediction-choices">
        {CHOICES.map((choice, i) => {
          let state: 'idle' | 'correct' | 'wrong' = 'idle';
          if (answered) {
            if (choice.correct) state = 'correct';
            else if (selected === i) state = 'wrong';
          }
          return (
            <button
              key={i}
              className={`prediction-btn prediction-btn--${state}`}
              onClick={() => handleChoice(i)}
              disabled={answered}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className="caption-reveal">
          A · B = <span className="mono">{dotProductValue.toFixed(2)}</span>
        </p>
      )}
    </div>
  );
}
