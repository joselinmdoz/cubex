"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      smoothWheel: true,
      anchors: { offset: -104 },
      stopInertiaOnNavigate: true,
    });

    document.documentElement.dataset.smoothScroll = "on";

    const onJump = (event: Event) => {
      const hash = (event as CustomEvent<string>).detail;
      const target = document.querySelector(hash);

      if (target instanceof HTMLElement) {
        lenis.scrollTo(target, { offset: -104 });
      }
    };

    window.addEventListener("cubex:scrollto", onJump);

    return () => {
      window.removeEventListener("cubex:scrollto", onJump);
      delete document.documentElement.dataset.smoothScroll;
      lenis.destroy();
    };
  }, []);

  return null;
}
