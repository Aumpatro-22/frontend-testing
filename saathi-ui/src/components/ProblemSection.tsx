"use client";

import { motion } from "framer-motion";
import { Eye, Lock, Clock } from "lucide-react";

const cards = [
  {
    icon: Eye,
    title: "The Invisible Cage",
    desc: "You tell yourself you're protecting people by hiding. In reality, you're building walls that compound every day.",
    gradient: "from-primary to-accent-violet",
    accent: "primary",
    delay: 0.05,
    /* Deliberately offset — break the grid */
    offsetY: "mt-0",
  },
  {
    icon: Lock,
    title: "Patterns of Silence",
    desc: "Your silence follows patterns you cannot see. AI Saathi detects these loops and gently illuminates them.",
    gradient: "from-accent-pink to-secondary",
    accent: "accent-pink",
    delay: 0.15,
    offsetY: "mt-10",
  },
  {
    icon: Clock,
    title: "The Cost of Waiting",
    desc: "Every day compounds the weight. The path out doesn't get easier — but starting does get more urgent.",
    gradient: "from-accent-cyan to-accent-emerald",
    accent: "accent-cyan",
    delay: 0.25,
    offsetY: "mt-5",
  },
];

export default function ProblemSection() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden noise-bg" style={{
      background: "linear-gradient(180deg, #ffffff 0%, #f8f7ff 60%, #f0f4ff 100%)",
    }}>
      {/* Mesh orbs — left-weighted to balance Hero */}
      <div className="orb w-[400px] h-[400px] bg-accent-pink/8 top-24 -right-24 animate-float" />
      <div className="orb w-[300px] h-[300px] bg-primary/6 bottom-16 left-1/3 animate-float-slow" style={{ animationDelay: "4s" }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header — left-aligned for dynamic balance */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 bg-accent-pink/8 border border-accent-pink/10 text-accent-pink px-5 py-2.5 rounded-full text-sm font-medium mb-6">
              Understanding the Problem
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-thin leading-[1.08] text-text-primary tracking-tight">
              Isolation is a{" "}
              <em className="gradient-text font-light">weight,</em>
              <br />
              not a shield.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-lg text-text-secondary font-light leading-relaxed lg:pb-2"
          >
            Hiding isn&apos;t protecting you — it&apos;s building a cage.
            AI&nbsp;Saathi maps the patterns of your silence to find the path out,
            one gentle prompt at a time.
          </motion.p>
        </div>

        {/* Cards — intentional stagger offset breaks the grid */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-6 items-start">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: card.delay, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={card.offsetY}
            >
              <div className="group p-8 rounded-3xl bg-white hover:shadow-2xl hover:shadow-primary/6 transition-all duration-500 border border-gray-100/80 hover:border-primary/10 flex flex-col relative overflow-hidden">
                {/* Subtle gradient blob inside card */}
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(circle, rgba(79,70,229,0.06), transparent 70%)`,
                  }}
                />

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300 shadow-md`}
                >
                  <card.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-3 font-headline tracking-tight">
                  {card.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed flex-1">
                  {card.desc}
                </p>

                {/* Animated progress bar */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${[72, 58, 85][i]}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + card.delay, duration: 1, ease: "easeOut" }}
                  className={`h-0.5 bg-gradient-to-r ${card.gradient} rounded-full mt-8`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
