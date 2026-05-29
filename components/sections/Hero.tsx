"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/variants";
import { CheckCircle, XCircle } from "lucide-react";

function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 2000,
  start = false,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  start: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const animate = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) requestAnimationFrame(animate);
    };
    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [start, to, duration]);

  return (
    <span>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const leaks = [
  {
    label: "Calls Never Answered",
    value: 1240,
    prefix: "",
    suffix: "/yr",
    sublabel: "at $400/ticket avg",
  },
  {
    label: "Tech Hours Lost to Routing",
    value: 1170,
    prefix: "",
    suffix: "/yr",
    sublabel: "45 min/tech/day",
  },
  {
    label: "Invoices Chased Manually",
    value: 8400,
    prefix: "$",
    suffix: "/mo",
    sublabel: "sitting unpaid",
  },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [recovered, setRecovered] = useState(false);
  const [counting, setCounting] = useState(false);

  useEffect(() => {
    if (inView) {
      setCounting(true);
      const t = setTimeout(() => setRecovered(true), 2800);
      return () => clearTimeout(t);
    }
  }, [inView]);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-4 sm:px-6 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 60% -10%, rgba(37,99,235,0.12) 0%, transparent 70%)",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,38,64,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(26,38,64,0.2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow badge */}
        <motion.div variants={fadeUp}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#93BBFD] text-sm font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
            HVAC Revenue Recovery
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F1F5F9] leading-[1.08] tracking-tight mb-6"
        >
          Your HVAC business is losing{" "}
          <span className="bg-gradient-to-r from-white to-[#2563EB] bg-clip-text text-transparent">
            $17,000 a month.
          </span>
          <br className="hidden sm:block" />
          {" "}Most owners can&apos;t find where.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl text-[#64748B] max-w-2xl mb-10 leading-relaxed"
        >
          We&apos;ve mapped the 3 places revenue disappears from 3–10 tech shops
          — missed calls, routing waste, unpaid invoices. We plug all three.
        </motion.p>

        {/* CTA group */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <Button href="#cta" size="lg">
            Book Your Free Audit Call
          </Button>
          <a
            href="#how"
            className="text-[#64748B] hover:text-[#F1F5F9] transition-colors text-base font-medium"
          >
            See how it works ↓
          </a>
        </motion.div>

        {/* Leak counter visual */}
        <motion.div
          ref={ref}
          variants={fadeUp}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl"
        >
          {leaks.map((leak, i) => (
            <motion.div
              key={i}
              className="bg-[#0D1420] border border-[#1A2640] rounded-xl p-5 text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
            >
              {/* Status indicator */}
              <div className="flex items-center gap-1.5 mb-3">
                {recovered ? (
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-red-400" />
                )}
                <span
                  className={`text-xs font-medium transition-colors duration-500 ${
                    recovered ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {recovered ? "Recovered ✓" : "Unrecovered"}
                </span>
              </div>

              {/* Animated number */}
              <div className="font-mono text-2xl font-bold text-[#F1F5F9] mb-1">
                <CountUp
                  to={leak.value}
                  prefix={leak.prefix}
                  suffix={leak.suffix}
                  start={counting}
                  duration={2000}
                />
              </div>

              {/* Labels */}
              <p className="text-xs font-medium text-[#F1F5F9] mb-0.5">
                {leak.label}
              </p>
              <p className="text-xs text-[#64748B]">{leak.sublabel}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
