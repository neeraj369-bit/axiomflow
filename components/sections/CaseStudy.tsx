import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { Quote, CheckCircle } from "lucide-react";

const beforeAfter = [
  {
    metric: "Missed calls",
    before: "12+/week",
    after: "2–3/week",
  },
  {
    metric: "Dispatch routing",
    before: "Gut feel",
    after: "Optimised daily routes",
  },
  {
    metric: "Google rating",
    before: "4.1 stars",
    after: "4.4 stars (52 new reviews)",
  },
  {
    metric: "Invoice collection",
    before: "Manual chasing",
    after: "55% paid automatically",
  },
];

const stats = [
  {
    value: "8–10",
    unit: "calls/week",
    label: "That used to be $3,200–$4,000 a week walking out the door.",
  },
  {
    value: "$3,650",
    unit: "/month",
    label: "Routing savings. 45 min per tech per day, 4 techs, 22 days.",
  },
  {
    value: "+0.3",
    unit: "stars",
    label: "52 new reviews in 90 days. From invisible to #2 in their area.",
  },
  {
    value: "$6,300",
    unit: "/month",
    label: "Invoice recovery — 55% cleared before Mike touched anything.",
  },
];

export function CaseStudy() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#080D1A]">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Story */}
          <AnimatedItem>
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-xs font-semibold tracking-widest uppercase text-[#2563EB] mb-4 block">
                  Case Study
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#F1F5F9] mb-4 leading-tight">
                  A 4-tech shop in Phoenix added $14,000 a month in 90 days.
                </h2>
                <p className="text-[#64748B] text-lg leading-relaxed">
                  Mike runs a 4-tech residential HVAC company. He wasn&apos;t doing anything wrong.
                  He was just losing money in places he couldn&apos;t see.
                </p>
              </div>

              {/* Before/After table */}
              <div className="bg-[#0D1420] border border-[#1A2640] rounded-2xl overflow-hidden">
                <div className="grid grid-cols-3 px-5 py-3 border-b border-[#1A2640]">
                  <span className="text-xs font-semibold text-[#334155] uppercase tracking-wide">Metric</span>
                  <span className="text-xs font-semibold text-red-400/70 uppercase tracking-wide">Before</span>
                  <span className="text-xs font-semibold text-emerald-400/70 uppercase tracking-wide">After 90 days</span>
                </div>
                {beforeAfter.map((row, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-3 px-5 py-4 items-center gap-2 ${
                      i < beforeAfter.length - 1 ? "border-b border-[#0F1A2E]" : ""
                    }`}
                  >
                    <span className="text-xs text-[#64748B] font-medium">{row.metric}</span>
                    <span className="text-xs text-red-400/80 font-mono">{row.before}</span>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                      <span className="text-xs text-emerald-400 font-mono">{row.after}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <div className="border-l-2 border-[#2563EB] pl-5 py-2">
                <Quote className="w-5 h-5 text-[#2563EB]/40 mb-3" />
                <p className="text-[#F1F5F9] text-lg font-medium leading-relaxed italic mb-3">
                  &ldquo;I didn&apos;t know I was losing that much. I thought we were just busy.
                  Turns out we were busy and bleeding.&rdquo;
                </p>
                <p className="text-[#64748B] text-sm">— Mike, Owner · Phoenix, AZ</p>
              </div>
            </div>
          </AnimatedItem>

          {/* Right — Numbers */}
          <AnimatedItem>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#0D1420] border border-[#1A2640] rounded-xl p-5 flex flex-col gap-3 hover:border-[#2563EB]/20 transition-colors duration-300"
                >
                  <div className="font-mono text-3xl font-bold text-[#F1F5F9] leading-none">
                    {stat.value}
                    <span className="text-lg text-[#64748B] font-normal ml-1">{stat.unit}</span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
