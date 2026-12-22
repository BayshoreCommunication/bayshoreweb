"use client";
import { useEffect, useState, type ReactNode } from "react";

function SmoothScrolling({ children }: { children: ReactNode }) {
  const [LenisProvider, setLenisProvider] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    // Only enable smooth scrolling on desktop pointer devices after load;
    // native touch scrolling on mobile is faster and avoids rAF main-thread overhead.
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let cancelled = false;
    const loadLenis = () => {
      import("@studio-freight/react-lenis")
        .then((mod) => {
          if (!cancelled) {
            setLenisProvider(() => mod.ReactLenis);
          }
        })
        .catch(() => {});
    };

    if ("requestIdleCallback" in window) {
      const id = (window as any).requestIdleCallback(loadLenis, {
        timeout: 2000,
      });
      return () => {
        cancelled = true;
        (window as any).cancelIdleCallback(id);
      };
    }

    const timer = setTimeout(loadLenis, 1000);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  if (!LenisProvider) {
    return <>{children}</>;
  }

  return (
    <LenisProvider root options={{ lerp: 0.1, duration: 1.5, smoothTouch: false }}>
      {children}
    </LenisProvider>
  );
}

export default SmoothScrolling;
