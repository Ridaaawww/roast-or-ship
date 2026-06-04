"use client";

import { useEffect, useRef } from "react";

export function StarField() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const stars: HTMLDivElement[] = [];
    const shooters: HTMLDivElement[] = [];

    for (let i = 0; i < 180; i++) {
      const star = document.createElement("div");
      star.className = "star";
      const size = Math.random() * 2 + 0.5;
      const minOp = (Math.random() * 0.15 + 0.05).toFixed(2);
      const maxOp = (Math.random() * 0.6 + 0.3).toFixed(2);
      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        --duration: ${(Math.random() * 4 + 2).toFixed(1)}s;
        --delay: ${(Math.random() * 5).toFixed(1)}s;
        --min-opacity: ${minOp};
        --max-opacity: ${maxOp};
      `;
      container.appendChild(star);
      stars.push(star);
    }

    for (let i = 0; i < 4; i++) {
      const shooter = document.createElement("div");
      shooter.className = "shooting-star";
      shooter.style.cssText = `
        left: ${Math.random() * 40}%;
        top: ${Math.random() * 50}%;
        --shoot-dur: ${(Math.random() * 2 + 1.5).toFixed(1)}s;
        --shoot-delay: ${(Math.random() * 12 + i * 4).toFixed(1)}s;
      `;
      container.appendChild(shooter);
      shooters.push(shooter);
    }

    return () => {
      stars.forEach((s) => s.remove());
      shooters.forEach((s) => s.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
