"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Star, CreditCard } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/variants";

function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 2000,
  start = false,
  decimals = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  start: boolean;
  decimals?: number;
}) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const animate = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((eased * to).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [start, to, duration, decimals]);

  const display =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString();
  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

const breakdown = [
  {
    icon: Phone,
    bgClass: "bg-[#2563EB]/10",
    colorClass: "text-[#2563EB]",
    value: 15000,
    prefix: "Up to $",
    suffix: "/mo",
    label: "Recovered missed call revenue",
  },
  {
    icon: MapPin,
    bgClass: "bg-[#10B981]/10",
    colorClass: "text-[#10B981]",
    value: 3650,
    prefix: "$",
    suffix: "/mo",
    label: "Routing efficiency gains",
  },
  {
    icon: CreditCard,
    bgClass: "bg-[#8B5CF6]/10",
    colorClass: "text-[#8B5CF6]",
    value: 60,
    prefix: "",
    suffix: "%",
    label: "Invoice recovery before you intervene",
  },
  {
    icon: Star,
    bgClass: "bg-[#F59E0B]/10",
    colorClass: "text-[#F59E0B]",
    value: 20,
    prefix: "+",
    suffix: "%",
    label: "More inbound calls from review lift",
  },
];

export function ROI() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="roi" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Eyebrow + big number */}
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[#2563EB] mb-6 block">
            The Numbers
          </span>

          <div className="mb-3">
            <span className="font-mono text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#F1F5F9] to-[#2563EB] bg-clip-text text-transparent leading-none">
              $17,000 – $23,000
            </span>
          </div>

          <p className="text-[#64748B] text-xl mb-6">recovered per month</p>

          <p className="text-[#64748B] text-base max-w-2xl mx-auto leading-relaxed">
            For a 4-tech shop at $1.2M/year, that&apos;s a{" "}
            <span className="text-[#F1F5F9] font-semibold">19% revenue lift</span>{" "}
            — from plugging leaks that were already there.
          </p>
        </motion.div>

        {/* Breakdown grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {breakdown.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="bg-[#0D1420] border border-[#1A2640] rounded-xl p-5 flex flex-col gap-3"
              >
                <div
                  className={`w-9 h-9 rounded-lg ${item.bgClass} flex items-center justify-center`}
                >
                  <Icon className={`w-4 h-4 ${item.colorClass}`} />
                </div>
                <div className="font-mono text-2xl font-bold text-[#F1F5F9]">
                  <CountUp
                    to={item.value}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    start={inView}
                    duration={2000}
                  />
                </div>
                <p className="text-xs text-[#64748B] leading-snug">{item.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-[#334155] italic">
          Numbers based on 4-tech shop averages. Your numbers may differ — that&apos;s what the audit call is for.
        </p>
      </div>
    </section>
  );
}
