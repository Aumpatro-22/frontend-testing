"use client";

import { useEffect } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

/**
 * Maps page scrollYProgress [0 → 1] to CSS custom properties:
 * --glass-blur:       20px  → 42px
 * --glass-sat:        180%  → 260%
 * --glass-brightness: 1.05  → 1.0
 *
 * Glass elements consume these vars to simulate descending into a
 * "clinical sanctuary" with increasing immersive depth.
 */
export default function ScrollRefractionProvider() {
  const { scrollYProgress } = useScroll();

  // Set initial values
  useEffect(() => {
    document.documentElement.style.setProperty("--glass-blur", "20px");
    document.documentElement.style.setProperty("--glass-sat", "180%");
    document.documentElement.style.setProperty("--glass-brightness", "1.05");
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const blur       = 20 + latest * 22;   // 20px → 42px
    const sat        = 180 + latest * 80;  // 180% → 260%
    const brightness = 1.05 - latest * 0.04; // 1.05 → 1.01

    document.documentElement.style.setProperty("--glass-blur",       `${blur.toFixed(1)}px`);
    document.documentElement.style.setProperty("--glass-sat",        `${sat.toFixed(0)}%`);
    document.documentElement.style.setProperty("--glass-brightness", brightness.toFixed(3));
  });

  return null;
}
