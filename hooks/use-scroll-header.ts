"use client";

import { useEffect, useState } from "react";

type ScrollHeaderOptions = {
  hideAfter?: number;
  scrollThreshold?: number;
  compactAfter?: number;
};

export function useScrollHeader({
  hideAfter = 88,
  scrollThreshold = 10,
  compactAfter = 500,
}: ScrollHeaderOptions = {}) {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let previousScrollY = Math.max(0, window.scrollY);
    let accumulatedDelta = 0;
    let frameId: number | null = null;

    const updateScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const difference = currentScrollY - previousScrollY;

      setIsScrolled(currentScrollY > compactAfter);

      // Always show the header near the top.
      if (currentScrollY <= hideAfter) {
        setIsHeaderVisible(true);
        accumulatedDelta = 0;
      } else {
        // Reset accumulated distance when direction changes.
        if (
          (difference > 0 && accumulatedDelta < 0) ||
          (difference < 0 && accumulatedDelta > 0)
        ) {
          accumulatedDelta = 0;
        }

        accumulatedDelta += difference;

        // Scrolling down.
        if (accumulatedDelta >= scrollThreshold) {
          setIsHeaderVisible(false);
          accumulatedDelta = 0;
        }

        // Scrolling up.
        if (accumulatedDelta <= -scrollThreshold) {
          setIsHeaderVisible(true);
          accumulatedDelta = 0;
        }
      }

      previousScrollY = currentScrollY;
      frameId = null;
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [hideAfter, scrollThreshold, compactAfter]);

  return {
    isHeaderVisible,
    isScrolled,
  };
}
