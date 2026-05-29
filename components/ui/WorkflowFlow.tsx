"use client";

import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/variants";

interface WorkflowStep {
  label: string;
  sublabel?: string;
}

interface WorkflowFlowProps {
  steps: WorkflowStep[];
  color?: string;
}

export function WorkflowFlow({ steps, color = "#2563EB" }: WorkflowFlowProps) {
  return (
    <div className="w-full">
      {/* Desktop: horizontal */}
      <div className="hidden md:flex items-center gap-0 w-full">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center flex-1 min-w-0">
            <motion.div
              className="flex flex-col items-center flex-shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOnce}
              transition={{ delay: i * 0.12, duration: 0.35, ease: "easeOut" }}
            >
              {/* Node */}
              <div
                className="w-2.5 h-2.5 rounded-full mb-2 ring-2 ring-offset-2 ring-offset-[#0D1420]"
                style={{ backgroundColor: color }}
              />
              {/* Label */}
              <div className="text-center px-1">
                <p className="text-xs font-medium text-[#F1F5F9] leading-tight">
                  {step.label}
                </p>
                {step.sublabel && (
                  <p className="text-xs text-[#64748B] mt-0.5 leading-tight">
                    {step.sublabel}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Connector line — not after last item */}
            {i < steps.length - 1 && (
              <div className="flex-1 flex items-start pt-1 mx-1">
                <svg
                  className="w-full h-4"
                  viewBox="0 0 60 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.line
                    x1="0"
                    y1="6"
                    x2="52"
                    y2="6"
                    stroke={color}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    strokeOpacity="0.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={viewportOnce}
                    transition={{ delay: i * 0.12 + 0.2, duration: 0.4 }}
                  />
                  <motion.polygon
                    points="52,3 60,6 52,9"
                    fill={color}
                    fillOpacity="0.5"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={viewportOnce}
                    transition={{ delay: i * 0.12 + 0.4, duration: 0.2 }}
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical stack */}
      <div className="flex md:hidden flex-col gap-3">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className="w-2 h-2 rounded-full mt-1 flex-shrink-0"
                style={{ backgroundColor: color }}
              />
              {i < steps.length - 1 && (
                <div
                  className="w-px flex-1 mt-1 min-h-[20px]"
                  style={{ backgroundColor: `${color}40` }}
                />
              )}
            </div>
            <div className="pb-2">
              <p className="text-sm font-medium text-[#F1F5F9] leading-snug">
                {step.label}
              </p>
              {step.sublabel && (
                <p className="text-xs text-[#64748B] mt-0.5">{step.sublabel}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
