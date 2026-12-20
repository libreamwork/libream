"use client";

import React, { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  vx: number;
  vy: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isTouch || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const points: TrailPoint[] = [];
    const particles: Particle[] = [];
    let lastX = -100;
    let lastY = -100;
    let pointerActive = false;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX;
      const y = e.clientY;
      const vx = pointerActive ? x - lastX : 0;
      const vy = pointerActive ? y - lastY : 0;
      const speed = Math.hypot(vx, vy);

      lastX = x;
      lastY = y;
      pointerActive = true;

      points.push({ x, y, age: 0, vx, vy });
      if (points.length > 28) points.shift();

      if (speed > 3 && particles.length < 48) {
        const count = Math.min(2, Math.floor(speed / 14) + 1);
        for (let i = 0; i < count; i++) {
          particles.push({
            x: x + (Math.random() - 0.5) * 6,
            y: y + (Math.random() - 0.5) * 6,
            vx: -vx * 0.08 + (Math.random() - 0.5) * 1.1,
            vy: -vy * 0.08 + (Math.random() - 0.5) * 1.1,
            life: 0,
            maxLife: 28 + Math.random() * 18,
            size: 1.5 + Math.random() * 2.2,
            hue: Math.random() > 0.5 ? 190 : 220,
          });
        }
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const maxAge = 24;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age > maxAge) points.splice(i, 1);
      }

      if (points.length > 2) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const t = i / (points.length - 1);
          const alpha = (1 - curr.age / maxAge) * 0.42 * t;
          if (alpha <= 0.01) continue;

          // Interpolate Cyan (#06B6D4 -> 6, 182, 212) to Electric Royal Blue (#2563EB -> 37, 99, 235)
          const r = Math.round(6 + (37 - 6) * (1 - t));
          const g = Math.round(182 + (99 - 182) * (1 - t));
          const b = Math.round(212 + (235 - 212) * (1 - t));

          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, t * 5.2);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        const alpha = (1 - p.life / p.maxLife) * 0.5;
        ctx.fillStyle = `hsla(${p.hue}, 90%, 48%, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - p.life / p.maxLife * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] hidden sm:block"
    />
  );
}
