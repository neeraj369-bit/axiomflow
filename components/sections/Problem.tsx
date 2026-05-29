import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { Phone, MapPin, Star } from "lucide-react";

const leaks = [
  {
    icon: Phone,
    iconBg: "bg-red-500/10",
    iconColor: "text-red-400",
    tag: "Lead Leakage",
    tagColor: "text-red-400",
    headline: "Calls go unanswered",
    stat: "62%",
    statSub: "of calls to small HVAC businesses go unanswered",
    impact: "$200,000+ in service calls lost every year",
    impactColor: "text-red-400",
    body: "A 5-tech shop misses 10+ calls a week. At $400 a ticket, that's gone before the day starts.",
  },
  {
    icon: MapPin,
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
    tag: "Job Leakage",
    tagColor: "text-orange-400",
    headline: "Bad routing burns time",
    stat: "45 min",
    statSub: "lost per tech per day to inefficient routing",
    impact: "$3,650/month you can't bill",
    impactColor: "text-orange-400",
    body: "That's 190 hours a year per tech. Time your crew drives instead of works.",
  },
  {
    icon: Star,
    iconBg: "bg-yellow-500/10",
    iconColor: "text-yellow-400",
    tag: "Customer Leakage",
    tagColor: "text-yellow-400",
    headline: "Weak reviews kill new calls",
    stat: "4.1→4.5",
    statSub: "star rating improvement changes everything",
    impact: "15–20% more inbound calls",
    impactColor: "text-yellow-400",
    body: "One extra review a week compounds. At the end of the year, you're the shop people call first.",
  },
];

export function Problem() {
  return (
    <section id="problems" className="py-32 md:py-40 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <AnimatedSection className="text-center mb-20 md:mb-24">
          <span className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#2563EB] mb-5 block">
            The Three Leaks
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F1F5F9] mb-5 max-w-2xl mx-auto leading-[1.08] tracking-tight">
            Every HVAC business leaks revenue from the same 3 places.
          </h2>
          <p className="text-lg md:text-xl text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Most owners don&apos;t see it until they look at the numbers side by side.
          </p>
        </AnimatedSection>

        {/* Cards */}
        <AnimatedSection stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {leaks.map((leak) => {
            const Icon = leak.icon;
            return (
              <AnimatedItem key={leak.tag}>
                <div className="bg-[#0D1420] border border-[#1A2640] rounded-2xl p-8 md:p-10 h-full hover:border-[#2563EB]/30 transition-colors duration-300 flex flex-col gap-6">
                  {/* Icon + tag */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl ${leak.iconBg} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className={`w-5 h-5 ${leak.iconColor}`} />
                    </div>
                    <span
                      className={`text-xs font-semibold uppercase tracking-wide ${leak.tagColor}`}
                    >
                      {leak.tag}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-xl font-bold text-[#F1F5F9]">
                    {leak.headline}
                  </h3>

                  {/* Stat */}
                  <div>
                    <div className="font-mono text-4xl font-bold text-[#F1F5F9] leading-none mb-1">
                      {leak.stat}
                    </div>
                    <p className="text-sm text-[#64748B]">{leak.statSub}</p>
                  </div>

                  {/* Impact */}
                  <div className={`text-sm font-semibold ${leak.impactColor}`}>
                    {leak.impact}
                  </div>

                  {/* Body */}
                  <p className="text-sm text-[#64748B] leading-relaxed mt-auto">
                    {leak.body}
                  </p>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
