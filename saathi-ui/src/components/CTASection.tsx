"use client";

import { useRef, useCallback } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

/** Disable magnetic effect on touch devices */
const isTouchDevice = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: coarse)").matches;

/* ── Magnetic Glass-Refractive CTA ────────────────────── */
function GlassRefractiveButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // restDelta: 0.001 — kills micro-oscillations, saves CPU
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5, restDelta: 0.001 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5, restDelta: 0.001 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isTouchDevice()) return;
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 90) {
        x.set(dx * 0.42);
        y.set(dy * 0.42);
      }
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const glassStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(24px) saturate(200%) brightness(1.2)",
    WebkitBackdropFilter: "blur(24px) saturate(200%) brightness(1.2)",
    border: "1px solid rgba(255,255,255,0.3)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.4)",
    color: "#ffffff",
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY, ...glassStyle }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className="shimmer-btn group relative py-5 px-16 rounded-full font-bold text-lg overflow-hidden"
    >
      <span className="relative z-10 flex items-center gap-3">
        Start Your Ascent
        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </span>
    </motion.button>
  );
}

export default function CTASection() {
  return (
    <section className="relative py-36 md:py-48 overflow-hidden noise-bg">
      {/* Deep mesh gradient — no CSS animation, pure layered radials */}
      <div className="absolute inset-0 z-0 bg-[#06050f]" />
      <div className="absolute inset-0 z-0" style={{
        background: [
          "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(79,70,229,0.55) 0%, transparent 60%)",
          "radial-gradient(ellipse 50% 60% at 80% 20%, rgba(139,92,246,0.45) 0%, transparent 55%)",
          "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(236,72,153,0.38) 0%, transparent 60%)",
          "radial-gradient(ellipse 40% 40% at 70% 60%, rgba(249,115,22,0.22) 0%, transparent 50%)",
        ].join(", "),
      }} />

      {/* Cinematic dark video */}
      <div className="absolute inset-0 z-[1]">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30 mix-blend-screen">
          <source src="/Slow_animation_dark_202603280143.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#06050f] via-[#06050f]/30 to-transparent" />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: [60, 40, 80, 50, 70, 35][i],
            height: [60, 40, 80, 50, 70, 35][i],
            left: `${[15, 70, 40, 85, 25, 60][i]}%`,
            top: `${[20, 15, 70, 40, 60, 80][i]}%`,
            background: [
              "rgba(79,70,229,0.12)", "rgba(139,92,246,0.1)", "rgba(236,72,153,0.1)",
              "rgba(79,70,229,0.08)", "rgba(249,115,22,0.08)", "rgba(6,182,212,0.1)",
            ][i],
            filter: "blur(20px)",
          }}
          animate={{ y: [0, -30, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: [5,7,6,8,5.5,7.5][i], delay: i * 0.8 }}
        />
      ))}

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          {/* Stars */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center gap-1.5"
          >
            {[1,2,3,4,5].map((s) => (
              <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow" />
            ))}
            <span className="text-white/60 text-sm ml-3 font-medium">4.9 · 2,400+ users</span>
          </motion.div>

          {/* Ultra-thin headline */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-headline font-thin italic text-white leading-[1.04] tracking-tight drop-shadow-lg">
            Shatter the Glass.
            <br />
            <span className="gradient-text font-light">Step back into your life.</span>
          </h2>

          {/* Supporting text */}
          <p className="text-white/60 text-lg font-light max-w-lg mx-auto leading-relaxed">
            Your narrative isn&apos;t finished. It&apos;s just awaiting
            a new architect — and AI Saathi will walk every step with you.
          </p>

          {/* Glass-Refractive Magnetic CTA */}
          <div>
            <GlassRefractiveButton />
          </div>

          {/* Trust footnote */}
          <p className="text-white/30 text-xs uppercase tracking-widest font-medium pt-2">
            No credit card · Free to start · HIPAA Compliant
          </p>
        </motion.div>
      </div>
    </section>
  );
}
