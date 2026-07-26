import React, { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

export interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = "",
  duration = 1.5,
}) => {
  const [displayValue, setDisplayValue] = useState<string>("0");
  const countRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(countRef, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplayValue(value.toLocaleString());
      return;
    }

    const startValue = 0;
    const controls = animate(startValue, value, {
      duration: duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(Math.floor(latest).toLocaleString());
      },
    });

    return () => controls.stop();
  }, [value, duration, isInView, shouldReduceMotion]);

  return (
    <span ref={countRef} aria-live="polite" className="font-bold text-accent-green">
      {displayValue}
      {suffix}
    </span>
  );
};
