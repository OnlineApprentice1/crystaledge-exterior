"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";

/* ============================================
   CountUp — lightweight number counter
   Uses requestAnimationFrame with ease-out cubic.
   ============================================ */

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const prefersReducedMotion = useReducedMotion();
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    let start: number | null = null;

    function step(timestamp: number) {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.round(eased * end);
      setDisplay(current.toLocaleString());

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }, [end]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(end.toLocaleString());
      return;
    }

    if (isInView) {
      animate();
    }
  }, [isInView, prefersReducedMotion, end, animate]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ============================================
   Stats data
   ============================================ */

const stats = [
  { end: 8, suffix: "+", label: "Years in Business" },
  { end: 2500, suffix: "+", label: "Properties Cleaned" },
  { end: 180, suffix: "+", label: "5-Star Reviews" },
  { end: 100, suffix: "%", label: "Satisfaction Guarantee" },
] as const;

/* ============================================
   StatsSection
   ============================================ */

export default function StatsSection() {
  return (
    <section className="section-compact section-bg-frost mist-fade-top relative">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal animation="blur-sharpen">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="type-hero-sub text-accent font-bold">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="type-small text-base-content/60 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
