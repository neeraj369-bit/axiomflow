import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { WorkflowFlow } from "@/components/ui/WorkflowFlow";
import { Phone, Star, MapPin, CreditCard } from "lucide-react";

const workflows = [
  {
    number: "01",
    icon: Phone,
    color: "#2563EB",
    colorClass: "text-[#2563EB]",
    bgClass: "bg-[#2563EB]/10",
    title: "Every missed call gets a text back in 5 seconds",
    description:
      "Your phone texts every person who calls and doesn't get through. They reply with what they need. Emergencies page you instantly. Routine calls get booked.",
    steps: [
      { label: "Call missed" },
      { label: "Text sent in 5s" },
      { label: "Lead replies" },
      { label: "Routed by urgency" },
    ],
    result: "Recovers $200K+/yr in missed tickets",
  },
  {
    number: "02",
    icon: Star,
    color: "#F59E0B",
    colorClass: "text-[#F59E0B]",
    bgClass: "bg-[#F59E0B]/10",
    title: "Happy customers post reviews. Unhappy ones reach you first.",
    description:
      "When a job closes, your customer gets a review request. If they're happy, they get a link to Google. If they're not, you get a call before they post anything.",
    steps: [
      { label: "Job complete" },
      { label: "Review email sent" },
      { label: "4–5★ → Google link" },
      { label: "1–2★ → owner alert" },
    ],
    result: "15–20% more inbound calls in 90 days",
  },
  {
    number: "03",
    icon: MapPin,
    color: "#10B981",
    colorClass: "text-[#10B981]",
    bgClass: "bg-[#10B981]/10",
    title: "Your techs get the shortest routes. Every morning.",
    description:
      "At 6 AM, your jobs for the day get sorted by location. Each tech gets a text with their run in order — no back-and-forth, no wasted miles.",
    steps: [
      { label: "6 AM daily" },
      { label: "Jobs sorted by location" },
      { label: "Optimal route built" },
      { label: "Tech gets SMS briefing" },
    ],
    result: "Saves $3,650/month in routing waste",
  },
  {
    number: "04",
    icon: CreditCard,
    color: "#8B5CF6",
    colorClass: "text-[#8B5CF6]",
    bgClass: "bg-[#8B5CF6]/10",
    title: "Invoices go out the moment a job closes. Late ones follow up themselves.",
    description:
      "The second a job is marked done, your customer gets an invoice with a pay link. Unpaid at day 3? Reminder. Day 7? You get a text. No more chasing.",
    steps: [
      { label: "Job marked done" },
      { label: "Invoice + pay link sent" },
      { label: "Day 3: reminder" },
      { label: "Day 7: owner SMS" },
    ],
    result: "40–60% invoice recovery before you intervene",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="py-24 px-4 sm:px-6 border-y border-[#0F1A2E]"
      style={{ background: "linear-gradient(180deg, #05080F 0%, #080D1A 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#2563EB] mb-4 block">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F1F5F9] mb-4 max-w-2xl mx-auto leading-tight">
            Four systems. Three leaks plugged. Runs while you sleep.
          </h2>
          <p className="text-[#64748B] text-lg max-w-xl mx-auto">
            Each one turns a money leak into a money machine. Here&apos;s exactly what happens.
          </p>
        </AnimatedSection>

        {/* Cards */}
        <AnimatedSection stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {workflows.map((wf) => {
            const Icon = wf.icon;
            return (
              <AnimatedItem key={wf.number}>
                <div className="relative bg-[#0D1420] border border-[#1A2640] rounded-2xl p-6 md:p-8 h-full hover:border-[#1A2640]/80 transition-colors duration-300 flex flex-col gap-5">
                  {/* Number badge */}
                  <span className="absolute top-5 right-5 font-mono text-xs font-bold text-[#334155]">
                    {wf.number}
                  </span>

                  {/* Icon + title */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl ${wf.bgClass} flex items-center justify-center flex-shrink-0 mt-0.5`}
                    >
                      <Icon className={`w-5 h-5 ${wf.colorClass}`} />
                    </div>
                    <h3 className="text-lg font-bold text-[#F1F5F9] leading-snug pr-8">
                      {wf.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {wf.description}
                  </p>

                  {/* Flow diagram */}
                  <div className="py-2">
                    <WorkflowFlow steps={wf.steps} color={wf.color} />
                  </div>

                  {/* Result badge */}
                  <div className="mt-auto">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${wf.bgClass} ${wf.colorClass}`}
                    >
                      ✓ {wf.result}
                    </span>
                  </div>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
