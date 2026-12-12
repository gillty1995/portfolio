"use client";

import { useSyncExternalStore } from "react";

let mediaQuery: MediaQueryList | undefined;

function getMediaQuery() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return undefined;
  }

  return (mediaQuery ??= window.matchMedia("(prefers-reduced-motion: reduce)"));
}

function subscribe(onChange: () => void) {
  const query = getMediaQuery();
  if (!query) return () => {};

  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  // If preference detection is unavailable, keep the interface static and usable.
  return getMediaQuery()?.matches ?? true;
}

function getServerSnapshot() {
  // Match the existing normal-motion initial render during SSR and hydration.
  // Reduced-motion CSS exposes only marked reveal content before hydration.
  return false;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
