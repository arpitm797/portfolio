"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; tint: number };

export function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let particles: Particle[] = [];
    let pointer: { x: number; y: number } | null = null;
    let lastTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const previousWidth = width;
      const previousHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const mobile = width < 700;
      const count = Math.max(mobile ? 34 : 58, Math.min(mobile ? 58 : 104, Math.round((width * height) / (mobile ? 14500 : 12000))));
      if (particles.length && previousWidth && previousHeight) {
        particles = particles.slice(0, count).map(particle => ({
          ...particle,
          x: (particle.x / previousWidth) * width,
          y: (particle.y / previousHeight) * height,
        }));
      }
      while (particles.length < count) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          radius: Math.random() * 1.35 + 0.9,
          tint: Math.random(),
        });
      }
      draw(0);
    };

    const draw = (time: number) => {
      if (!context) return;
      const delta = time && lastTime ? Math.min(Math.max((time - lastTime) / 16.67, 0), 2) : 1;
      if (time) lastTime = time;
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (!reducedMotion) {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          if (particle.x < -8) particle.x = width + 8;
          if (particle.x > width + 8) particle.x = -8;
          if (particle.y < -8) particle.y = height + 8;
          if (particle.y > height + 8) particle.y = -8;
        }
      }

      const connectionDistance = width < 700 ? 126 : 166;
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < connectionDistance) {
            const alpha = (1 - distance / connectionDistance) * 0.27;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(139, 174, 223, ${alpha})`;
            context.lineWidth = 0.85;
            context.stroke();
          }
        }

        if (pointer) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 208) {
            const alpha = (1 - distance / 208) * 0.76;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(pointer.x, pointer.y);
            context.strokeStyle = particle.tint > 0.72
              ? `rgba(139, 202, 255, ${alpha})`
              : particle.tint > 0.48
                ? `rgba(190, 167, 246, ${alpha})`
                : `rgba(202, 229, 255, ${alpha})`;
            context.lineWidth = 1.05;
            context.stroke();
          }
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.tint > 0.72
          ? "rgba(172, 217, 255, .98)"
          : particle.tint > 0.48
            ? "rgba(211, 194, 255, .95)"
            : "rgba(222, 239, 255, .96)";
        context.shadowBlur = 9;
        context.shadowColor = particle.tint > 0.72
          ? "rgba(88, 160, 255, .86)"
          : particle.tint > 0.48
            ? "rgba(151, 112, 225, .68)"
            : "rgba(148, 201, 255, .78)";
        context.fill();
        context.shadowBlur = 0;
      }
    };

    const animate = (time: number) => {
      draw(time);
      frame = window.requestAnimationFrame(animate);
    };
    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (reducedMotion) draw(0);
    };
    const onPointerLeave = () => {
      pointer = null;
      if (reducedMotion) draw(0);
    };

    resize();
    if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("blur", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, []);

  return <div className="constellation-background" aria-hidden="true"><canvas ref={canvasRef} /></div>;
}
