import { useEffect, useRef } from 'react';

interface ScrollamaStepResponse {
  element: Element;
  index: number;
  direction: 'up' | 'down';
}

interface ScrollamaProgressResponse extends ScrollamaStepResponse {
  progress: number;
}

interface ScrollamaOptions {
  onStepEnter: (response: ScrollamaStepResponse) => void;
  onStepExit?: (response: ScrollamaStepResponse) => void;
  onStepProgress?: (response: ScrollamaProgressResponse) => void;
  offset?: number;
  progress?: boolean;
  debug?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyScrollama = any;

export function useScrollama(
  containerRef: React.RefObject<HTMLElement | null>,
  stepsSelector: string,
  options: ScrollamaOptions
) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!containerRef.current) return;

    let scroller: AnyScrollama = null;
    let destroyFn: (() => void) | undefined;

    async function init() {
      const mod = await import('scrollama');
      // scrollama is a UMD module: exports itself as default or as module.exports
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const scrollama = (mod as any).default ?? mod;

      scroller = scrollama();

      const setup: Record<string, unknown> = {
        step: stepsSelector,
        offset: optionsRef.current.offset ?? 0.5,
        debug: optionsRef.current.debug ?? false,
      };

      if (optionsRef.current.onStepProgress) {
        setup.progress = true;
      }

      scroller
        .setup(setup)
        .onStepEnter((res: ScrollamaStepResponse) => optionsRef.current.onStepEnter(res))
        .onStepExit((res: ScrollamaStepResponse) => optionsRef.current.onStepExit?.(res));

      if (optionsRef.current.onStepProgress) {
        scroller.onStepProgress((res: ScrollamaProgressResponse) =>
          optionsRef.current.onStepProgress?.(res)
        );
      }

      const handleResize = () => scroller?.resize();
      window.addEventListener('resize', handleResize);

      destroyFn = () => {
        window.removeEventListener('resize', handleResize);
        scroller?.destroy();
      };
    }

    init();

    return () => {
      destroyFn?.();
    };
  }, [stepsSelector]); // eslint-disable-line react-hooks/exhaustive-deps
}
