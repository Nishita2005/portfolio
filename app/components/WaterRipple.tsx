"use client";

import { useEffect, useRef } from "react";

type Ripple = { x: number; y: number; startedAt: number; strength: number; angle: number };
const RIPPLE_LIFETIME = 1250;
const MAX_RIPPLES = 14;

export default function WaterRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerPreference = window.matchMedia("(pointer: fine)");
    if (motionPreference.matches || !pointerPreference.matches) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previousPoint: { x: number; y: number } | null = null;
    const ripples: Ripple[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        const age = now - ripple.startedAt;
        if (age >= RIPPLE_LIFETIME) {
          ripples.splice(index, 1);
          continue;
        }
        const progress = age / RIPPLE_LIFETIME;
        const fade = (1 - progress) ** 1.65;
        const baseRadius = 12 + progress * (118 + ripple.strength * 28);
        context.save();
        context.translate(ripple.x, ripple.y);
        context.rotate(ripple.angle);
        for (let band = 0; band < 3; band += 1) {
          const radius = baseRadius - band * (9 + ripple.strength * 2);
          if (radius <= 0) continue;
          context.beginPath();
          context.ellipse(0, 0, radius * (1 + ripple.strength * 0.24), radius * 0.72, 0, 0, Math.PI * 2);
          context.strokeStyle = band === 0
            ? `rgba(199, 255, 112, ${fade * 0.44})`
            : `rgba(128, 223, 208, ${fade * (0.25 - band * 0.045)})`;
          context.lineWidth = band === 0 ? 1.25 : 0.8;
          context.stroke();
        }
        context.restore();
      }
      if (ripples.length > 0) frame = window.requestAnimationFrame(draw);
      else frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const point = { x: event.clientX, y: event.clientY };
      if (previousPoint) {
        const deltaX = point.x - previousPoint.x;
        const deltaY = point.y - previousPoint.y;
        const distance = Math.hypot(deltaX, deltaY);
        if (distance < 18) return;
        ripples.push({ x: point.x, y: point.y, startedAt: performance.now(), strength: Math.min(1, distance / 110), angle: Math.atan2(deltaY, deltaX) });
        if (ripples.length > MAX_RIPPLES) ripples.shift();
      }
      previousPoint = point;
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    const resetPointer = () => { previousPoint = null; };
    const onMotionChange = () => {
      if (!motionPreference.matches) return;
      ripples.length = 0;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      context.clearRect(0, 0, width, height);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", resetPointer);
    motionPreference.addEventListener("change", onMotionChange);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", resetPointer);
      motionPreference.removeEventListener("change", onMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="water-ripple" aria-hidden="true" />;
}