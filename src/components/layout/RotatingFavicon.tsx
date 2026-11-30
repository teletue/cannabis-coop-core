'use client';

import { useEffect } from 'react';
import { FAVICON_FRAMES } from './favicon-frames';

/**
 * RotatingFavicon component
 * Dynamically rotates the browser tab favicon using the bud graphic.
 * Uses 24 pre-rendered base64 frames (zero canvas calls, zero network lag, zero race conditions).
 * Removes competing static icon tags in Chromium to ensure the active tab updates immediately.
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

    let frameIdx = 0;
    let timer: ReturnType<typeof setInterval> | null = null;
    let isDisposed = false;

    // Remove any static or competing icon links that prevent Chrome from updating the tab icon
    const existingIcons = document.querySelectorAll<HTMLLinkElement>(
      "link[rel*='icon']:not([data-rotating='true'])"
    );
    existingIcons.forEach((el) => el.remove());

    // Create or find our designated dynamic rotating icon link
    let link = document.querySelector<HTMLLinkElement>("link[data-rotating='true']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.setAttribute('data-rotating', 'true');
      link.href = FAVICON_FRAMES[0];
      document.head.appendChild(link);
    }

    const step = () => {
      if (isDisposed) return;
      frameIdx = (frameIdx + 1) % FAVICON_FRAMES.length;
      const nextUri = FAVICON_FRAMES[frameIdx];

      // In Chromium browsers, replacing the link node or updating href guarantees immediate tab strip repaint
      const current = document.querySelector<HTMLLinkElement>("link[data-rotating='true']");
      if (current && current.parentNode) {
        const freshLink = document.createElement('link');
        freshLink.rel = 'icon';
        freshLink.type = 'image/png';
        freshLink.setAttribute('data-rotating', 'true');
        freshLink.href = nextUri;
        current.parentNode.replaceChild(freshLink, current);
      }
    };

    const startLoop = () => {
      if (timer !== null || isDisposed) return;
      timer = setInterval(step, 65); // 65ms * 24 frames ≈ 1.56s per 360-degree rotation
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

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (!document.hidden) {
      startLoop();
    }

    return () => {
      isDisposed = true;
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return null;
}
