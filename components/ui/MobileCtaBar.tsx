"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#05080F]/95 backdrop-blur-md border-t border-[#1A2640] px-4 py-3 safe-area-pb">
      <Button href="#cta" fullWidth size="md">
        Book Free Audit Call
      </Button>
    </div>
  );
}
