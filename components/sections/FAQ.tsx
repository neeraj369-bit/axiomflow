"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const faqs = [
  {
    q: "Is this just another software subscription?",
    a: "No. We build the system for you and run it. You don't log in to anything new. You don't manage anything. The calls get answered, the routes get optimised, the invoices go out — and you see it happen in your existing tools.",
  },
  {
    q: "We're not tech people. Do we have to learn anything?",
    a: "Nothing. Setup takes about a week. After that, your crew does their jobs the same way. Your phone texts missed callers. Your techs get morning routes. Invoices send themselves. You just watch the numbers change.",
  },
  {
    q: "How long until we see results?",
    a: "Most shops see recovered calls in day one. Reviews take 30–45 days to compound. Routing savings hit immediately. Full picture: 60–90 days.",
  },
  {
    q: "What does this cost?",
    a: "We don't publish pricing because it depends on your shop size and which systems make sense for you. The audit call is how we figure that out together. What we can say: the average 4-tech shop recovers 8–12x the monthly cost in the first 90 days.",
  },
  {
    q: "What if we decide it's not for us?",
    a: "You can cancel. We don't lock you into anything unreasonable. Most clients stay because the numbers make it obvious — but that's your call to make, not ours.",
  },
  {
    q: "Do we have to change how we run the business?",
    a: "No. Your team works the same way. We connect to your existing phone, scheduling system, and invoicing. Nothing gets ripped out. Things just start working better.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#2563EB] mb-4 block">
            Common Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F1F5F9] mb-4">
            Straight answers.
          </h2>
          <p className="text-[#64748B] text-lg">
            No sales spin. If you have a question not covered here, ask it on the call.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <Accordion.Root
            type="single"
            collapsible
            className="bg-[#0D1420] border border-[#1A2640] rounded-2xl overflow-hidden px-6"
          >
            {faqs.map((faq, i) => (
              <Accordion.Item
                key={i}
                value={`item-${i}`}
                className={i < faqs.length - 1 ? "border-b border-[#1A2640]" : ""}
              >
                <Accordion.Trigger className="group flex w-full items-center justify-between py-5 text-left text-[#F1F5F9] font-medium text-sm sm:text-base hover:text-white transition-colors duration-200 cursor-pointer">
                  {faq.q}
                  <ChevronDown
                    className="w-4 h-4 text-[#64748B] transition-transform duration-200 group-data-[state=open]:rotate-180 flex-shrink-0 ml-4"
                    aria-hidden
                  />
                </Accordion.Trigger>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
                  <p className="text-[#64748B] text-sm leading-relaxed pb-5 pr-8">
                    {faq.a}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </AnimatedSection>
      </div>
    </section>
  );
}
