"use client";

import { useEffect } from "react";

const FALLBACK_HEADER_OFFSET = 96;
const SCROLL_MARGIN = 16;

export default function ScrollToActiveTopic() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const getHeaderOffset = () => {
      const header = document.querySelector<HTMLElement>(
        "header, [data-site-header]",
      );
      if (!header) return FALLBACK_HEADER_OFFSET;
      return header.getBoundingClientRect().height + SCROLL_MARGIN;
    };

    const scrollToId = (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;

      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        getHeaderOffset();

      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    };

    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      window.requestAnimationFrame(() => scrollToId(id));
    };

    const initialFrame = window.requestAnimationFrame(() => {
      if (window.location.hash) onHashChange();
    });

    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return null;
}