"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function AboutCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 400 };
  const xDot = useSpring(x, springConfig);
  const yDot = useSpring(y, springConfig);
  const xRing = useSpring(x, { ...springConfig, stiffness: 200 });
  const yRing = useSpring(y, { ...springConfig, stiffness: 200 });

  useEffect(() => {
    const isTouch = () => "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch()) return;

    setVisible(true);
    document.body.classList.add("about-custom-cursor");

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor-hover]");
      setHovering(!!interactive);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mouseout", handleOver);
    return () => {
      document.body.classList.remove("about-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseout", handleOver);
    };
  }, [x, y]);

  if (!visible) return null;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
        <motion.div
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(0,160,227,0.8)]"
          style={{ left: xDot, top: yDot }}
        />
        <motion.div
          className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan/80 bg-cyan/5 shadow-[0_0_24px_4px_rgba(0,160,227,0.4)]"
          style={{ left: xRing, top: yRing }}
          animate={{
            scale: hovering ? 1.2 : 0.5,
            opacity: hovering ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        />
      </div>
    </>
  );
}
