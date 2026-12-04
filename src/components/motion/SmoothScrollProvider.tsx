"use client";

import React, { createContext, useContext, useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.082,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    ScrollTrigger.refresh();
    const headerOffset = window.innerWidth >= 1024 ? 80 : 64;

    const resolveTop = (): number | null => {
      if (target === "#top" || target === 0) return 0;
      if (typeof target === "number") return target;
      const el =
        typeof target === "string"
          ? (document.querySelector(target) as HTMLElement | null)
          : target;
      if (!el) return null;
      return Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
    };

    const destTop = resolveTop();
    if (destTop === null) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(destTop, {
        duration: 1.25,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        onComplete: () => {
          const settledTop = resolveTop();
          if (settledTop !== null && Math.abs(window.scrollY - settledTop) > 6) {
            lenisRef.current?.scrollTo(settledTop, { immediate: true });
          }
        },
      });
      return;
    }

    window.scrollTo({ top: destTop, behavior: "smooth" });
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
