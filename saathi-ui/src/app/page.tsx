"use client";

import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import CTASection from "@/components/CTASection";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col" style={{ background: "#FAF8F4" }}>
      {/* ── Navigation ── */}
      <nav className="fixed top-0 w-full z-50 glass-bright border-b border-white/40">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-headline italic tracking-tight gradient-text font-semibold">
            AI&nbsp;Saathi
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["The Journey", "Our Method", "Journal", "Sanctuary"].map((item, i) => (
              <a
                key={item}
                className={`text-sm font-medium transition-colors duration-300 ${
                  i === 0 ? "text-primary" : "text-text-secondary hover:text-primary"
                }`}
                href="#"
              >
                {item}
              </a>
            ))}
          </div>
          <button className="shimmer-btn py-2.5 px-7 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent-pink hover:shadow-lg hover:shadow-primary/15 hover:scale-[1.03] transition-all duration-300 active:scale-95 flex items-center gap-2">
            Begin Journey
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* ── Sections ── */}
      <HeroSection />

      {/* ── Rumi Quote Bridge ── */}
      <div className="relative w-full py-20 md:py-28 text-center px-6 md:px-12 overflow-hidden noise-bg"
        style={{ background: "linear-gradient(135deg, #EDE9F6 0%, #F5EFE6 50%, #F0F6F2 100%)" }}>
        <div className="orb w-[300px] h-[300px] bg-primary/8 -top-20 -left-20 animate-float" />
        <div className="orb w-[300px] h-[300px] bg-accent-pink/7 -top-20 -right-20 animate-float" style={{ animationDelay: "2.5s" }} />
        <blockquote className="max-w-3xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="text-3xl md:text-4xl lg:text-5xl font-headline font-thin italic text-text-primary leading-tight tracking-tight"
          >
            &ldquo;The wound is the place&nbsp;where
            <br />
            the <span className="gradient-text font-light">Light</span> enters you.&rdquo;
          </motion.p>
          <motion.cite
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="block mt-6 text-[11px] uppercase tracking-[0.25em] font-bold text-text-muted not-italic"
          >
            — Rumi
          </motion.cite>
        </blockquote>
      </div>

      <ProblemSection />
      <SolutionSection />
      <CTASection />

      {/* ── Footer ── */}
      <footer className="w-full py-20 px-6 md:px-12 bg-[#110C1A] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-14">
            <div className="md:col-span-1 space-y-4">
              <div className="font-headline text-xl italic text-white font-thin">AI&nbsp;Saathi</div>
              <p className="text-white/40 text-sm leading-relaxed font-light">
                An Ascending Sanctuary for the Mind. Clinically grounded. Emotionally attuned.
              </p>
            </div>
            {[
              { title: "Product", links: ["The Journey", "Our Method", "Sanctuary", "Pricing"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Clinical Ethics", "HIPAA Compliance"] },
              { title: "Connect", links: ["Contact Support", "Journal", "Community", "Careers"] },
            ].map((col) => (
              <div key={col.title} className="space-y-4">
                <h4 className="text-[10px] text-white/25 uppercase tracking-[0.18em] font-bold">{col.title}</h4>
                <div className="space-y-3">
                  {col.links.map((link) => (
                    <a key={link} className="block text-sm text-white/40 hover:text-white transition-colors duration-300 font-light" href="#">
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/25 text-xs">© 2026 AI Saathi. All rights reserved.</p>
            <p className="text-white/25 text-[10px] tracking-wider italic">Built with intention. Designed with empathy.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
