"use client";

import { useRef, useCallback, useState } from "react";
import { motion, useSpring, useMotionValue, Variants } from "framer-motion";
import { Shield, MessageSquare, Sparkles, Heart, Zap } from "lucide-react";

/* ── 3D Tilt Card with Ghost Spotlight ─────────────────── */
function TiltCard({
  children,
  className = "",
  style,
  cardIndex,
  hoveredCard,
  setHoveredCard,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  cardIndex: number;
  hoveredCard: number | null;
  setHoveredCard: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const cfg = { stiffness: 180, damping: 20, mass: 0.7, restDelta: 0.001 };
  const rotateX = useSpring(useMotionValue(0), cfg);
  const rotateY = useSpring(useMotionValue(0), cfg);
  const scale   = useSpring(useMotionValue(1), { stiffness: 220, damping: 22, restDelta: 0.001 });

  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width  - 0.5) * 10);
    rotateX.set(-((e.clientY - r.top)  / r.height - 0.5) * 10);
  }, [rotateX, rotateY]);

  const handleEnter = useCallback(() => { scale.set(1.012); setHoveredCard(cardIndex); }, [scale, setHoveredCard, cardIndex]);
  const handleLeave = useCallback(() => { rotateX.set(0); rotateY.set(0); scale.set(1); setHoveredCard(null); }, [rotateX, rotateY, scale, setHoveredCard]);

  const isGhosted = hoveredCard !== null && hoveredCard !== cardIndex;

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, scale, transformPerspective: 900, ...style }}
      animate={{ opacity: isGhosted ? 0.6 : 1 }}
      transition={{ opacity: { duration: 0.2 } }}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={`tilt-card ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Attention Mechanism SVG ──────────────────────────── */
function AttentionMechanism() {
  type Pt = { x: number; y: number };
  const nodes: Record<string, Pt[]> = {
    input:  [{ x: 30, y: 30 }, { x: 30, y: 65 }, { x: 30, y: 100 }],
    hidden: [{ x: 110, y: 45 }, { x: 110, y: 80 }],
    output: [{ x: 185, y: 62 }],
  };

  const edges: [Pt, Pt, number, number][] = [
    [nodes.input[0], nodes.hidden[0], 0.9, 0],
    [nodes.input[1], nodes.hidden[0], 0.5, 0.4],
    [nodes.input[1], nodes.hidden[1], 0.8, 0.8],
    [nodes.input[2], nodes.hidden[1], 0.7, 1.2],
    [nodes.hidden[0], nodes.output[0], 0.9, 1.6],
    [nodes.hidden[1], nodes.output[0], 0.75, 2.0],
  ];

  const colors = ["#6B5ACF", "#9478C0", "#B5637A"];

  return (
    <svg viewBox="0 0 215 130" className="w-full h-full" fill="none">
      <defs>
        <filter id="glow-attn">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feComposite in="SourceGraphic" in2="b" operator="over" />
        </filter>
      </defs>
      {edges.map(([a, b, w, d], i) => (
        <g key={i}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(107,90,207,0.10)" strokeWidth={w * 2} />
          <motion.line
            x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            stroke={`rgba(107,90,207,${w * 0.8})`}
            strokeWidth={w * 2.2} strokeLinecap="round"
            strokeDasharray="10 180"
            initial={{ strokeDashoffset: 190 }}
            animate={{ strokeDashoffset: -190 }}
            transition={{ repeat: Infinity, duration: 2.4, delay: d % 2.4, ease: "linear" }}
            filter="url(#glow-attn)"
          />
        </g>
      ))}
      {[
        { pts: nodes.input,  c: colors[0] },
        { pts: nodes.hidden, c: colors[1] },
        { pts: nodes.output, c: colors[2] },
      ].map(({ pts, c }, li) =>
        pts.map((p, ni) => (
          <motion.circle key={`${li}-${ni}`} cx={p.x} cy={p.y} r={4.5} fill={c} filter="url(#glow-attn)"
            animate={{ r: [3.5, 5.5, 3.5], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 2, delay: li * 0.3 + ni * 0.2 }}
          />
        ))
      )}
      <text x="8"   y="72"  fontSize="7.5" fill="rgba(107,90,207,0.4)" fontFamily="Inter,sans-serif">Input</text>
      <text x="91"  y="108" fontSize="7.5" fill="rgba(107,90,207,0.4)" fontFamily="Inter,sans-serif">Hidden</text>
      <text x="171" y="82"  fontSize="7.5" fill="rgba(181,99,122,0.6)"  fontFamily="Inter,sans-serif">Out</text>
    </svg>
  );
}

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

/* ── Section ─────────────────────────────────────────── */
export default function SolutionSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const tp = (i: number) => ({ cardIndex: i, hoveredCard, setHoveredCard });

  return (
    <section className="relative py-28 md:py-36 overflow-hidden noise-bg" style={{ background: "#FAF8F4" }}>
      {/* Muted orbs */}
      <div className="orb w-[480px] h-[480px] bg-primary/7 -top-32 left-1/2 -translate-x-1/2 animate-pulse-soft" />
      <div className="orb w-[280px] h-[280px] bg-accent-violet/6 bottom-16 -left-12 animate-float" />
      <div className="orb w-[280px] h-[280px] bg-accent-pink/5  bottom-16 -right-12 animate-float" style={{ animationDelay: "3.5s" }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={{ hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 border text-sm font-medium px-5 py-2.5 rounded-full mb-6"
            style={{ background: "rgba(93,148,118,0.08)", borderColor: "rgba(93,148,118,0.15)", color: "#5D9476" }}>
            <Sparkles className="w-4 h-4" />
            The Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-headline font-thin text-text-primary mb-5 tracking-tight leading-tight">
            We walk the mountain
            <br />
            <em className="gradient-text font-light">with you.</em>
          </h2>
          <p className="text-base text-text-secondary font-light leading-relaxed">
            A clinically-grounded, adaptive environment where your feelings
            are heard, mapped, and met with clarity.
          </p>
        </motion.div>

        {/* ── Layout: 2 rows ── */}

        {/* Row 1: Featured AI Chat (full width) */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.7, delay: 0.05 } } }}
          className="mb-4"
        >
          <TiltCard
            className="w-full rounded-3xl relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #4D3FAA 0%, #7B5EA7 45%, #B5637A 100%)" }}
            {...tp(0)}
          >
            <video autoPlay loop muted playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-screen pointer-events-none">
              <source src="/Bubbles_drift_upward_202603280133.mp4" type="video/mp4" />
            </video>
            <div className="relative z-10 p-8 md:p-10 grid md:grid-cols-[1fr_1.5fr] gap-8 items-center">
              {/* Left: label + title */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-4 h-4 text-white/60" />
                  <span className="text-[10px] text-white/50 uppercase tracking-[0.18em] font-semibold">Live Context</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-headline font-light text-white leading-snug mb-3">
                  AI that listens between <em>the words.</em>
                </h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">
                  Your language carries hidden patterns. Saathi surfaces them — gently, precisely.
                </p>
              </div>
              {/* Right: chat bubbles */}
              <div className="space-y-3 max-w-sm ml-auto w-full">
                <div className="flex justify-end">
                  <div className="bg-white/12 backdrop-blur-sm rounded-2xl rounded-tr-sm px-4 py-3">
                    <p className="text-sm text-white/85">I keep putting everything off. I don&apos;t know why.</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white/8 border border-white/12 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%]">
                    <p className="text-sm text-white leading-relaxed">
                      &ldquo;You&apos;ve used <span className="text-yellow-300/90 font-semibold">&lsquo;later&rsquo;</span> four times today. What is the exact cost of not starting <em>right now?</em>&rdquo;
                    </p>
                  </div>
                </div>
                <div className="flex gap-1.5 pl-3 pt-0.5">
                  {[0, 0.18, 0.36].map((d) => (
                    <motion.div key={d} animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ repeat: Infinity, duration: 1.3, delay: d }}
                      className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Row 2: 3 equal cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-4">

          {/* Card: Attention Mechanism */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.65, delay: 0.12 } } }}
          >
            <TiltCard className="h-full p-7 rounded-3xl flex flex-col border border-primary/8 hover:border-primary/16 transition-colors duration-400"
              style={{ background: "#F0EDF8" }} {...tp(1)}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shadow-md"
                style={{ background: "linear-gradient(135deg, #6B5ACF, #9478C0)" }}>
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="font-bold text-text-primary mb-1.5 font-headline text-base">Attention Mechanism</div>
              <div className="text-xs text-text-muted leading-relaxed mb-5">
                Neural inference in real-time — always connecting your patterns.
              </div>
              <div className="flex-1 min-h-[120px]">
                <AttentionMechanism />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" />
                <span className="text-[10px] text-accent-emerald font-bold uppercase tracking-wider">Model active</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* Card: Privacy */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.65, delay: 0.2 } } }}
          >
            <TiltCard className="h-full p-7 rounded-3xl flex flex-col border border-accent-emerald/12 hover:border-accent-emerald/22 transition-colors duration-400"
              style={{ background: "#F0F6F2" }} {...tp(2)}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shadow-md"
                style={{ background: "linear-gradient(135deg, #5D9476, #5890A6)" }}>
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="font-bold text-text-primary mb-1.5 font-headline text-base">Zero-Inference Privacy</div>
              <p className="text-xs text-text-muted leading-relaxed flex-1 mb-6">
                Your thoughts are sovereign. Nothing leaves your device. Encrypted, always.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {["AES-256", "E2E Encrypted", "HIPAA"].map((tag) => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold rounded-full px-3.5 py-1.5"
                    style={{ background: "rgba(93,148,118,0.12)", color: "#5D9476" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>

          {/* Card: Grounding */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.65, delay: 0.28 } } }}
          >
            <TiltCard className="h-full p-7 rounded-3xl flex flex-col border border-secondary/10 hover:border-secondary/18 transition-colors duration-400"
              style={{ background: "#FAF2EC" }} {...tp(3)}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shadow-md"
                style={{ background: "linear-gradient(135deg, #C9845A, #D9A07A)" }}>
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div className="font-bold text-text-primary mb-1.5 font-headline text-base">Emotional Grounding</div>
              <p className="text-xs text-text-muted leading-relaxed flex-1 mb-6">
                Clinically validated techniques delivered at the exact moment you need them.
              </p>
              {/* Progress ring */}
              <div className="flex items-center gap-4 mt-auto">
                <svg className="w-14 h-14 -rotate-90 shrink-0" viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="16" fill="none" stroke="rgba(201,132,90,0.12)" strokeWidth="3" />
                  <motion.circle cx="22" cy="22" r="16" fill="none"
                    stroke="#C9845A" strokeWidth="3" strokeLinecap="round"
                    strokeDasharray="100.5"
                    initial={{ strokeDashoffset: 100.5 }}
                    whileInView={{ strokeDashoffset: 13 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 1.4, ease: "easeOut" }}
                  />
                </svg>
                <div>
                  <div className="text-2xl font-thin font-headline" style={{ color: "#C9845A" }}>87%</div>
                  <div className="text-[10px] text-text-muted uppercase tracking-wider">Effectiveness</div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Row 3: Stats — clean bar */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.65, delay: 0.34 } } }}
          className="grid grid-cols-3 divide-x divide-primary/8 rounded-3xl border border-primary/8 overflow-hidden"
          style={{ background: "#F5EFE6" }}
        >
          {[
            { value: "87%",    label: "Recovery uplift",  grad: "gradient-text"      },
            { value: "24/7",   label: "Always present",   grad: "gradient-text-blue" },
            { value: "0 data", label: "Shared with anyone", grad: "gradient-text"    },
          ].map((s) => (
            <div key={s.label} className="text-center py-8 px-4">
              <div className={`text-3xl md:text-4xl font-thin font-headline ${s.grad}`}>{s.value}</div>
              <div className="text-[10px] text-text-muted uppercase tracking-widest mt-2 font-medium">{s.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
