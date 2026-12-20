import { useEffect, useRef } from 'react';

const SELECTOR = '.fade-up, .fade-left, .fade-right, .scale-in, .zoom-in';

export function useScrollAnimation() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const children = entry.target.querySelectorAll(SELECTOR);
          if (entry.isIntersecting) {
            children.forEach((child, i) => {
              setTimeout(() => child.classList.add('visible'), i * 90);
            });
          } else if (entry.boundingClientRect.top > 0) {
            // element scrolled back above viewport — reset so it re-animates on scroll-down
            children.forEach((child) => child.classList.remove('visible'));
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
