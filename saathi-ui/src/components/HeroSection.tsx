"use client";

import { useRef, useCallback } from "react";
import {
  motion,
  Variants,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ChevronDown, Sparkles, ArrowRight, Shield, BrainCircuit } from "lucide-react";

/** Detect touch-only devices — magnetic effect disabled on mobile/tablet */
const isTouchDevice = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: coarse)").matches;

/* ── Magnetic Button ──────────────────────────────────── */
function MagneticCTA() {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // restDelta: 0.001 — prevents invisible micro-oscillations that keep the CPU alive
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.5, restDelta: 0.001 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.5, restDelta: 0.001 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      // Disabled on touch devices to prevent jumpy mobile UI
      if (isTouchDevice()) return;
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80) {
        x.set(dx * 0.38);
        y.set(dy * 0.38);
      }
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="shimmer-btn group relative px-10 py-4 rounded-full text-white font-semibold text-base overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/25 active:scale-95"
      whileTap={{ scale: 0.96 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent-violet to-accent-pink rounded-full" />
      <span className="relative z-10 flex items-center gap-2">
        Initiate My Ascent
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </motion.button>
  );
}

/* ── Sentiment Flow Micro-Vis ─────────────────────────── */
function SentimentFlow() {
  const bars = [0.3, 0.5, 0.4, 0.7, 0.6, 0.85, 0.7, 0.9, 0.75, 0.95, 0.88, 1];
  return (
    <div className="flex items-end gap-[3px] h-12 w-full">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.8 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 rounded-full origin-bottom"
          style={{
            height: `${h * 100}%`,
            background: `linear-gradient(to top, #4f46e5, #8b5cf6, #ec4899)`,
            opacity: 0.3 + h * 0.7,
          }}
        />
      ))}
    </div>
  );
}

/* ── Hero ─────────────────────────────────────────────── */
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
    visible: {
      opacity: 1, y: 0, filter: "blur(0px)",
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden noise-bg pt-20"
      style={{ background: "#FAF8F4" }}
    >
      {/* ── Parallax Bubble Video ── */}
      <motion.div style={{ y: yParallax }} className="absolute inset-0 z-0 h-[130%]">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-[0.07]">
          <source src="/Bubbles_drift_upward_202603280133.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ── Mesh Gradient Orbs (weighted left) ── */}
      <div className="orb w-[700px] h-[700px] bg-primary/12 -top-48 -left-48 animate-pulse-soft z-0" />
      <div className="orb w-[500px] h-[500px] bg-accent-violet/10 top-1/3 -left-32 animate-float-slow z-0" />
      <div className="orb w-[350px] h-[350px] bg-accent-pink/8 top-1/4 right-16 animate-float z-0" style={{ animationDelay: "4s" }} />
      <div className="orb w-[280px] h-[280px] bg-accent-cyan/8 bottom-24 right-1/4 animate-float-slow z-0" style={{ animationDelay: "2s" }} />

      {/* ── 60/40 Asymmetrical Layout ── */}
      <motion.div
        style={{ opacity: opacityFade }}
        className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-8 items-center max-w-7xl mx-auto px-6 md:px-12"
      >
        {/* LEFT — Text (60%) */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="py-20 lg:py-0"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 text-primary px-5 py-2.5 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Emotional Support
            </span>
          </motion.div>

          {/* Headline — left-aligned, ultra-thin */}
          <motion.h1
            variants={fadeUp}
            className="text-[clamp(3.5rem,8vw,7rem)] font-headline font-thin leading-[1.02] mb-8 tracking-tight text-left"
          >
            <span className="gradient-text font-light">Break&nbsp;the</span>
            <br />
            <em className="text-text-primary font-extralight italic">Surface.</em>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-text-secondary font-light leading-relaxed mb-12 max-w-lg"
          >
            The silence inside is deafening. You don&apos;t have to stay in
            the quiet alone. Bridge the gap between where you are and where
            you need to&nbsp;be.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-5 mb-16">
            <MagneticCTA />
            <button className="text-sm font-semibold text-text-secondary hover:text-primary transition-colors duration-300 flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-primary/30 transition-colors">
                <svg className="w-3 h-3 text-primary ml-0.5" fill="currentColor" viewBox="0 0 12 12">
                  <polygon points="3,1 11,6 3,11" />
                </svg>
              </div>
              See how it works
            </button>
          </motion.div>

          {/* Trust signals */}
          <motion.div variants={fadeUp} className="flex items-center gap-6">
            {[
              { icon: Shield, label: "HIPAA Compliant", color: "text-accent-emerald" },
              { icon: BrainCircuit, label: "Clinical Grade", color: "text-primary" },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${color}`} />
                <span className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — Cognitive Panel (40%) */}
        <motion.div
          initial={{ opacity: 0, x: 30, filter: "blur(12px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex flex-col gap-4 py-20"
        >
          {/* Emotional state card */}
          <div className="glass-bright rounded-3xl p-6 relative overflow-hidden">
            <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted mb-1">
              Sentiment Flow
            </div>
            <div className="text-sm font-semibold text-text-primary mb-4">
              Current emotional trajectory
            </div>
            <SentimentFlow />
            <div className="flex justify-between mt-2 text-[10px] text-text-muted">
              <span>6 days ago</span>
              <span className="text-accent-emerald font-bold">↑ Ascending</span>
            </div>
          </div>

          {/* Adaptive context card */}
          <div className="glass-bright rounded-3xl p-5 relative overflow-hidden border-l-2 border-primary/30">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent-violet flex items-center justify-center shrink-0">
                <BrainCircuit className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-text-primary mb-1">Adaptive AI Context</div>
                <div className="text-xs text-text-muted leading-relaxed">
                  &ldquo;You mentioned &lsquo;waiting&rsquo; 3 times today. Pattern detected: avoidance cycle.&rdquo;
                </div>
              </div>
            </div>
            {/* Typing dots */}
            <div className="flex gap-1 pl-11 mt-3">
              {[0, 0.2, 0.4].map((d) => (
                <motion.div
                  key={d}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.2, delay: d }}
                  className="w-1.5 h-1.5 rounded-full bg-primary/50"
                />
              ))}
            </div>
          </div>

          {/* User count */}
          <div className="flex items-center gap-3 px-2">
            <div className="flex -space-x-2">
              {["bg-primary", "bg-accent-pink", "bg-secondary", "bg-accent-cyan"].map((c, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-[9px] font-bold`}
                >
                  {["A", "S", "R", "M"][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="text-sm font-bold text-text-primary">2,400+</div>
              <div className="text-[10px] text-text-muted">on their ascent</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-text-muted uppercase tracking-[0.25em] font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
          <ChevronDown className="w-4 h-4 text-primary/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
