'use client';

import { useEffect } from 'react';

/**
 * RotatingFavicon component
 * Dynamically rotates the browser tab favicon using the bud graphic.
 * Pre-computes 36 rotated frames in memory once on mount so runtime
 * CPU and memory overhead is practically zero (no canvas redraws per tick).
 * Automatically stops when tab is backgrounded (Page Visibility API).
 * Respects prefers-reduced-motion media query.
 */
export default function RotatingFavicon() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Honor accessibility preference
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/favicon-32x32.png';

    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frames: string[] = [];
    let frameIdx = 0;
    let timer: ReturnType<typeof setInterval> | null = null;
    let isDisposed = false;

    // Get or create favicon link tag
    let link: HTMLLinkElement | null =
      document.querySelector("link[rel*='icon'][data-rotating='true']") ||
      document.querySelector("link[rel*='icon']");

    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.setAttribute('data-rotating', 'true');
      document.head.appendChild(link);
    } else {
      link.setAttribute('data-rotating', 'true');
    }

    const startLoop = () => {
      if (timer !== null || frames.length === 0 || isDisposed) return;
      timer = setInterval(() => {
        if (!link || frames.length === 0) return;
        frameIdx = (frameIdx + 1) % frames.length;
        link.href = frames[frameIdx];
      }, 50); // 50ms = 20 fps (1.8s per complete 360-degree rotation)
    };

    const stopLoop = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    img.onload = () => {
      if (isDisposed) return;
      const TOTAL_FRAMES = 36;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const angle = (i * 2 * Math.PI) / TOTAL_FRAMES;
        ctx.clearRect(0, 0, 32, 32);
        ctx.save();
        ctx.translate(16, 16);
        ctx.rotate(angle);
        ctx.drawImage(img, -14, -14, 28, 28);
        ctx.restore();
        frames.push(canvas.toDataURL('image/png'));
      }

      document.addEventListener('visibilitychange', onVisibilityChange);
      if (!document.hidden) {
        startLoop();
      }
    };

    return () => {
      isDisposed = true;
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return null;
}
