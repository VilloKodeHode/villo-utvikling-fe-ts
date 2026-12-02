"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Sends a Vercel Analytics event when an element with data-track is clicked,
// so links can stay in server components:
//   <Link data-track="CTA click" data-track-location="hero">
//   <Link data-track="Package selected" data-track-package="start">
// Events never include anything about the visitor.
export function ClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const element = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-track]"
      );
      if (!element?.dataset.track) return;

      const { trackLocation, trackPackage } = element.dataset;
      track(element.dataset.track, {
        page: window.location.pathname,
        ...(trackLocation && { location: trackLocation }),
        ...(trackPackage && { package: trackPackage }),
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
