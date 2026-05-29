import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CalendarDays, CheckCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative py-32 px-4 sm:px-6 overflow-hidden bg-[#0F172A]"
    >
      {/* Subtle radial gradient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(37,99,235,0.1) 0%, transparent 70%)",
        }}
      />

      <AnimatedSection className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-8">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 text-[#2563EB]">
          <CalendarDays className="w-4 h-4" />
          <span className="text-sm font-semibold">Free 30-Minute Audit Call</span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#F1F5F9] leading-tight">
          Ready to find your leaks?
        </h2>

        {/* Sub */}
        <p className="text-lg text-[#64748B] max-w-lg leading-relaxed">
          Book a 30-minute call. We&apos;ll map exactly where your revenue is going and what it takes to stop it — no pitch, no pressure, just numbers.
        </p>

        {/* CTA Button */}
        <div className="w-full sm:w-auto pt-2">
          <Button
            href="https://cal.com/axiomflow/audit"
            size="lg"
            className="w-full sm:w-auto"
          >
            Book Your Free 30-Minute Audit
          </Button>
        </div>

        {/* Trust micro-signals */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          {[
            "Free — no charge, ever",
            "No commitment required",
            "We show our work",
          ].map((signal) => (
            <div key={signal} className="flex items-center gap-1.5 justify-center sm:justify-start">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
              <span className="text-xs text-[#64748B]">{signal}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Footer strip */}
      <div className="relative z-10 mt-16 text-center">
        <p className="text-xs text-[#334155]">
          © 2024 Axiom Flow. Built for HVAC businesses doing $500K–$5M/year.
        </p>
      </div>
    </section>
  );
}
