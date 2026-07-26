'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Renders the loader overlay and wires up:
 *  - the boot progress bar (once, on first load)
 *  - [data-r] scroll-reveal via IntersectionObserver
 *  - [data-count] number counters via IntersectionObserver
 *
 * The reveal/counter observers are re-initialized on every route change
 * (via usePathname) because this component lives in the root layout and
 * stays mounted across client-side navigation — new pages bring in new
 * [data-r]/[data-count] elements that nothing would otherwise watch.
 */
export default function ClientEffects() {
  const pathname = usePathname();

  // Loader: set up once for the whole session.
  useEffect(() => {
    const loader = document.getElementById('v-loader');
    const fill = document.querySelector<HTMLElement>('.vl-fill');
    const pct = document.querySelector<HTMLElement>('.vl-pct');
    let n = 0;
    document.body.style.overflow = 'hidden';

    const t = setInterval(() => {
      n = Math.min(n + Math.floor(Math.random() * 7) + 2, 100);
      if (fill) fill.style.width = n + '%';
      if (pct) pct.textContent = n + '%';
      if (n >= 100) {
        clearInterval(t);
        setTimeout(() => {
          loader?.classList.add('done');
          document.body.style.overflow = '';
        }, 400);
      }
    }, 35);

    return () => clearInterval(t);
  }, []);

  // Scroll-reveal + counters: re-run on every route change so newly
  // mounted page content gets observed too.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('on');
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      document.querySelectorAll('[data-r]:not(.on)').forEach((el) => io.observe(el));

      document.querySelectorAll<HTMLElement>('[data-count]:not([data-counted])').forEach((el) => {
        el.setAttribute('data-counted', '1');
        const io2 = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                const target = parseFloat(el.getAttribute('data-count') || '0');
                const suf = el.getAttribute('data-suf') || '';
                const dur = 1600;
                const start = performance.now();
                const tick = (now: number) => {
                  const p = Math.min((now - start) / dur, 1);
                  const ease = 1 - Math.pow(1 - p, 3);
                  el.textContent = Math.floor(target * ease) + suf;
                  if (p < 1) requestAnimationFrame(tick);
                  else el.textContent = target + suf;
                };
                requestAnimationFrame(tick);
                io2.unobserve(el);
              }
            });
          },
          { threshold: 0.5 }
        );
        io2.observe(el);
      });
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <div id="v-loader">
      <div className="vl-inner">
        <div className="vl-logo">Vet2Mploy</div>
        <div className="vl-sub">by Phexara Ltd</div>
        <div className="vl-bar">
          <div className="vl-fill" />
        </div>
        <div className="vl-pct">0%</div>
      </div>
    </div>
  );
}