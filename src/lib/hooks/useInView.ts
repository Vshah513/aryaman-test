"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  /** Fraction of the element visible before it counts as in view. */
  threshold?: number;
  /** Margin around the root (e.g. trigger slightly before fully visible). */
  rootMargin?: string;
  /** Keep observing and toggle out when it leaves. Default: fire once. */
  once?: boolean;
};

/**
 * Native IntersectionObserver reveal hook — no animation library.
 * Returns a ref to attach and a boolean `inView`.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
  once = true,
}: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
