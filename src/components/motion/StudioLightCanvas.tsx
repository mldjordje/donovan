"use client";

import React, { useEffect, useRef } from "react";

interface StudioLightCanvasProps {
  variant: "daylight" | "velvet";
  className?: string;
}

/**
 * Photographic Studio Lighting Rig (2D Canvas at 0.3x internal resolution).
 * - "daylight": Warm Novi Beograd morning window gobo shafts & soft porcelain caustics.
 * - "velvet": Theatrical warm rose-champagne stage spotlight cone over deep velvet mauve.
 * Automatically pauses via IntersectionObserver when offscreen and renders a single calm
 * static light frame when prefers-reduced-motion is enabled.
 */
export function StudioLightCanvas({ variant, className = "" }: StudioLightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = true;

    // Normalized pointer with smooth spring-like lerp
    const pointer = { x: 0.62, y: 0.34, targetX: 0.62, targetY: 0.34 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = 0.28; // Low-res internal buffer gives natural photographic optical softness
      width = Math.max(160, Math.floor(rect.width * scale));
      height = Math.max(120, Math.floor(rect.height * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00035;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      if (variant === "daylight") {
        // 1. Ambient Morning Window Key-Light (Upper-right atelier skylight)
        const keyX = width * (0.58 + (pointer.x - 0.5) * 0.22 + Math.sin(t) * 0.03);
        const keyY = height * (0.26 + (pointer.y - 0.5) * 0.16 + Math.cos(t * 0.8) * 0.02);
        const keyRadius = Math.max(width, height) * 0.72;

        const keyGrad = ctx.createRadialGradient(keyX, keyY, 0, keyX, keyY, keyRadius);
        keyGrad.addColorStop(0, "rgba(255, 252, 247, 0.72)");
        keyGrad.addColorStop(0.42, "rgba(251, 243, 235, 0.36)");
        keyGrad.addColorStop(1, "rgba(234, 226, 216, 0)");
        ctx.fillStyle = keyGrad;
        ctx.fillRect(0, 0, width, height);

        // 2. Architectural Venetian Linen Gobo Shafts (3 diagonal warm sunlight beams)
        ctx.save();
        ctx.translate(width * 0.52, height * 0.12);
        ctx.rotate(-0.46 + (pointer.x - 0.5) * 0.05);

        for (let i = 0; i < 3; i++) {
          const drift = Math.sin(t * 1.15 + i * 1.4) * width * 0.025;
          const beamX = (i - 1) * width * 0.19 + drift;
          const beamW = width * (0.11 + i * 0.015);
          const beamH = height * 1.45;

          const beamGrad = ctx.createLinearGradient(beamX - beamW, 0, beamX + beamW, 0);
          beamGrad.addColorStop(0, "rgba(255, 251, 245, 0)");
          beamGrad.addColorStop(0.5, i === 1 ? "rgba(255, 251, 246, 0.34)" : "rgba(255, 248, 241, 0.22)");
          beamGrad.addColorStop(1, "rgba(255, 251, 245, 0)");

          ctx.fillStyle = beamGrad;
          ctx.fillRect(beamX - beamW, -height * 0.3, beamW * 2, beamH);
        }
        ctx.restore();

        // 3. Subtle Warm Rose-Blush Fill Bounce (Lower-left reflector bounce)
        const fillX = width * (0.18 - (pointer.x - 0.5) * 0.08);
        const fillY = height * 0.78;
        const fillGrad = ctx.createRadialGradient(fillX, fillY, 0, fillX, fillY, width * 0.52);
        fillGrad.addColorStop(0, "rgba(225, 194, 204, 0.24)");
        fillGrad.addColorStop(1, "rgba(234, 226, 216, 0)");
        ctx.fillStyle = fillGrad;
        ctx.fillRect(0, 0, width, height);
      } else {
        // "velvet" — Theatrical Champagne-Rose Stage Spotlight Cone
        const spotX = width * (0.36 + (pointer.x - 0.5) * 0.24 + Math.sin(t * 0.9) * 0.04);
        const spotY = height * (0.28 + (pointer.y - 0.5) * 0.22 + Math.cos(t * 0.7) * 0.03);
        const spotRadius = Math.max(width, height) * 0.68;

        const stageGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, spotRadius);
        stageGrad.addColorStop(0, "rgba(186, 108, 136, 0.28)");
        stageGrad.addColorStop(0.45, "rgba(118, 56, 80, 0.16)");
        stageGrad.addColorStop(1, "rgba(51, 24, 36, 0)");
        ctx.fillStyle = stageGrad;
        ctx.fillRect(0, 0, width, height);

        // Secondary Rim Light on Right Documentary Column
        const rimX = width * 0.78;
        const rimY = height * (0.56 + Math.sin(t * 0.75) * 0.08);
        const rimGrad = ctx.createRadialGradient(rimX, rimY, 0, rimX, rimY, width * 0.48);
        rimGrad.addColorStop(0, "rgba(238, 206, 217, 0.14)");
        rimGrad.addColorStop(1, "rgba(51, 24, 36, 0)");
        ctx.fillStyle = rimGrad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    resize();
    drawFrame(0);

    if (reduceMotion) {
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const tick = (now: number) => {
      if (inView) {
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    window.addEventListener("resize", resize);
    if (!isCoarse) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      if (!isCoarse) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
