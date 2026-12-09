import { useEffect } from 'react';

/**
 * Applies 3D pointer-tracking tilt & glare on fine-pointer devices,
 * or scroll-driven tilt on touch devices, matching the reference behavior.
 */
export function useTilt(): void {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
      return;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
    const createdGlares: HTMLElement[] = [];

    elements.forEach((el) => {
      if (el.tagName !== 'IMG' && !el.classList.contains('p3d') && !el.querySelector(':scope > .gl')) {
        const glare = document.createElement('i');
        glare.className = 'gl';
        el.appendChild(glare);
        createdGlares.push(glare);
      }
    });

    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const cleanups: Array<() => void> = [];

    if (fine) {
      elements.forEach((el) => {
        const maxTilt = +(el.dataset.tilt || 10);

        const onPointerMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.classList.add('hot');
          el.style.setProperty('--ry', `${x * maxTilt * 2}deg`);
          el.style.setProperty('--rx', `${-y * maxTilt * 2}deg`);
          el.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
          el.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
          el.style.setProperty('--go', '1');
        };

        const onPointerLeave = () => {
          el.classList.remove('hot');
          el.style.setProperty('--rx', '0deg');
          el.style.setProperty('--ry', '0deg');
          el.style.setProperty('--go', '0');
        };

        el.addEventListener('pointermove', onPointerMove);
        el.addEventListener('pointerleave', onPointerLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onPointerMove);
          el.removeEventListener('pointerleave', onPointerLeave);
        });
      });
    } else {
      let ticking = 0;
      const run = () => {
        ticking = 0;
        const H = window.innerHeight;
        elements.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -50 || r.top > H + 50) return;
          const p = Math.max(-1, Math.min(1, ((r.top + r.height / 2) / H - 0.5) * 2));
          const maxTilt = +(el.dataset.tilt || 10) * 0.9;
          const sign = i % 2 ? 1 : -1;
          el.style.setProperty('--rx', `${p * maxTilt}deg`);
          el.style.setProperty('--ry', `${sign * p * maxTilt * 0.6}deg`);
          el.style.setProperty('--gy', `${50 - p * 60}%`);
          el.style.setProperty('--gx', `${50 + sign * p * 30}%`);
          el.style.setProperty('--go', `${(1 - Math.abs(p)) * 0.9}`);
        });
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = requestAnimationFrame(run);
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', run);
      run();

      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', run);
        if (ticking) cancelAnimationFrame(ticking);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      createdGlares.forEach((g) => g.remove());
    };
  }, []);
}
