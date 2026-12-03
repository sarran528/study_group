import { useEffect, useState } from 'react';

/**
 * Reveals `count` items one-by-one so freshly loaded lists appear in a stable,
 * ordered way instead of popping in all at once. Returns how many items are
 * currently allowed to render; the rest should render as skeletons.
 */
export function useStaggeredReveal(count: number, stepMs = 55): number {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    setVisible(0);

    if (count <= 0) {
      return;
    }

    let current = 0;
    let timer: ReturnType<typeof setTimeout>;

    const revealNext = () => {
      current += 1;
      setVisible(current);

      if (current < count) {
        timer = setTimeout(revealNext, stepMs);
      }
    };

    timer = setTimeout(revealNext, stepMs);

    return () => clearTimeout(timer);
  }, [count, stepMs]);

  return visible;
}
