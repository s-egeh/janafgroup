"use client";

import { useEffect, useRef, type ReactNode } from "react";

type LenisScrollProps = { children: ReactNode };

export function LenisScroll({ children }: LenisScrollProps) {
  const rafRef = useRef<number>(0);
  const lenisRef = useRef<{ raf: (t: number) => void; destroy: () => void } | null>(null);

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        // Dynamic import so build passes when lenis is not installed (npm install lenis)
        const mod = await import("lenis").catch(() => null);
        if (!mounted || !mod?.default) return;
        const Lenis = mod.default as new (opts?: object) => { raf: (t: number) => void; destroy: () => void };
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        lenisRef.current = lenis;
        function raf(time: number) {
          lenis.raf(time);
          rafRef.current = requestAnimationFrame(raf);
        }
        rafRef.current = requestAnimationFrame(raf);
      } catch {
        // Lenis not installed or load failed – scroll normally
      }
    };
    init();
    return () => {
      mounted = false;
      cancelAnimationFrame(rafRef.current);
      lenisRef.current?.destroy?.();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
