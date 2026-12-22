"use client";
import { useEffect, useRef, useState } from "react";

interface co {
  num: number;
  duration: number;
}

const Count: React.FC<co> = ({ num, duration }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(num);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || hasPlayedRef.current) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          observer.disconnect();

          const totalMs = Math.max(300, duration * 1000);
          const startTime = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / totalMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * num));
            if (progress < 1) {
              frameId = requestAnimationFrame(tick);
            }
          };

          frameId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [num, duration]);

  return <span ref={spanRef}>{displayValue}</span>;
};

export default Count;
