"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#05080F]/90 backdrop-blur-md border-b border-[#1A2640]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Wordmark */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="text-[#F1F5F9] font-semibold text-lg tracking-tight">
              Axiom Flow
            </span>
          </a>

          {/* CTA */}
          <Button href="#cta" size="sm">
            <span className="hidden md:inline">Book Strategy Call</span>
            <span className="md:hidden">Book Call</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
