import { useEffect } from 'react';

/**
 * Observes all `.rv` elements and adds the `.on` class when they enter the viewport.
 */
export function useReveal(): void {
  useEffect(() => {
    const targets = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
