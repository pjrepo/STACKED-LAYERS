'use client';

import { useRef } from 'react';
import { scaleLinear } from 'd3-scale';
import { useDotProductStore } from '@/store/useDotProductStore';
import { useScrollama } from '@/hooks/useScrollama';
import { StickyPanel } from './StickyPanel';
import { INITIAL_MAGNITUDE } from '@/lib/constants';

// Scroll-driven animation ranges
const STAGE1_ANGLE = scaleLinear().domain([0, 1]).range([20, 200]);
const STAGE2_MAGNITUDE = scaleLinear().domain([0, 1]).range([INITIAL_MAGNITUDE, 3.0]);

export function ScrollNarrative() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setScrollStage, setScrollAngle, setScrollMagnitude } = useDotProductStore();

  useScrollama(containerRef, '.scroll-step', {
    offset: 0.5,
    progress: true,
    onStepEnter: ({ index }) => {
      setScrollStage(index as 0 | 1 | 2 | 3);
    },
    onStepProgress: ({ index, progress }) => {
      if (index === 1) {
        setScrollAngle(STAGE1_ANGLE(progress));
      }
      if (index === 2) {
        setScrollMagnitude(STAGE2_MAGNITUDE(progress));
      }
    },
  });

  return (
    <section
      ref={containerRef}
      style={{ position: 'relative', height: '400vh' }}
      aria-label="Scroll narrative"
    >
      {/* Sticky visualization panel */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 1,
        }}
      >
        <StickyPanel />
      </div>

      {/* Ghost scroll step triggers — invisible, just drive Scrollama */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        {/* Step 0: initial state */}
        <div
          className="scroll-step"
          data-step="0"
          style={{ position: 'absolute', top: '0', height: '25vh', width: '100%' }}
        />
        {/* Step 1: B rotates */}
        <div
          className="scroll-step"
          data-step="1"
          style={{ position: 'absolute', top: '25vh', height: '100vh', width: '100%' }}
        />
        {/* Step 2: B scales */}
        <div
          className="scroll-step"
          data-step="2"
          style={{ position: 'absolute', top: '125vh', height: '100vh', width: '100%' }}
        />
        {/* Step 3: prediction */}
        <div
          className="scroll-step"
          data-step="3"
          style={{ position: 'absolute', top: '225vh', height: '100vh', width: '100%' }}
        />
      </div>
    </section>
  );
}
