"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Prevents Three.js from loading on routes that don’t need it
const DynamicTheCosmos = dynamic(
  () => import("./TheCosmos").then((mod) => mod.TheCosmos),
  {
    ssr: false,
    loading: () => null,
  }
);

// The 3D background is only loaded on desktop, for visitors who haven't
// asked for reduced motion, and not until the browser is idle. Mobile gets
// the CSS star background in the root layout instead.
export const DeferredCosmos = () => {
  const [showCosmos, setShowCosmos] = useState(false);

  useEffect(() => {
    const canShow = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    ).matches;
    if (!canShow) return;

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setShowCosmos(true), {
        timeout: 4000,
      });
      return () => window.cancelIdleCallback(id);
    }

    const id = setTimeout(() => setShowCosmos(true), 2000);
    return () => clearTimeout(id);
  }, []);

  return showCosmos ? <DynamicTheCosmos /> : null;
};
