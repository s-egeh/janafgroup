"use client";

import { useRef, useEffect } from "react";

const RADIUS = 120;
const PARTICLE_COUNT = 180;
const TEMA_LAT = 5.67;
const TEMA_LNG = -0.02;

function project(lat: number, lng: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((180 + lng) * Math.PI) / 180;
  return {
    x: r * Math.sin(phi) * Math.cos(theta),
    y: -r * Math.cos(phi),
    z: r * Math.sin(phi) * Math.sin(theta),
  };
}

export function ParticleGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);
  const rotationRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio ?? 1, 2);
    const size = 320;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const particles: { lat: number; lng: number; isTema?: boolean }[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const lat = (Math.random() - 0.5) * 160;
      const lng = (Math.random() - 0.5) * 360;
      particles.push({ lat, lng });
    }
    particles.push({ lat: TEMA_LAT, lng: TEMA_LNG, isTema: true });

    function draw() {
      if (!ctx) return;
      const w = size;
      const h = size;
      const cx = w / 2;
      const cy = h / 2;
      const r = RADIUS;
      rotationRef.current += 0.004;

      ctx.clearRect(0, 0, w, h);

      const rot = rotationRef.current;
      particles.forEach((p) => {
        const { x, y, z } = project(p.lat, p.lng, r);
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        const xr = x * cos - z * sin;
        const zr = x * sin + z * cos;
        if (zr < -10) return;
        const scale = 280 / (280 + zr);
        const sx = cx + xr * scale;
        const sy = cy + y * scale;
        const alpha = (zr + r) / (r * 2);
        if (p.isTema) {
          ctx.beginPath();
          ctx.arc(sx, sy, 6, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(0, 160, 227, 0.95)";
          ctx.fill();
          ctx.strokeStyle = "rgba(0, 160, 227, 0.6)";
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 160, 227, ${0.2 + alpha * 0.5})`;
          ctx.fill();
        }
      });

      frameRef.current = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="mx-auto block h-[320px] w-[320px]"
      width={320}
      height={320}
      aria-hidden
    />
  );
}
