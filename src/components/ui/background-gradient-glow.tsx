"use client";

import { cn } from "@/lib/utils";

type BackgroundGradientGlowProps = {
  className?: string;
};

export function Component({ className }: BackgroundGradientGlowProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 z-0", className)}
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 10% 5%, rgba(215, 184, 157, 0.35), transparent 58%),
          radial-gradient(ellipse 70% 55% at 80% 30%, rgba(232, 206, 170, 0.4), transparent 60%),
          radial-gradient(ellipse 65% 55% at 20% 80%, rgba(200, 168, 130, 0.3), transparent 58%),
          radial-gradient(ellipse 60% 50% at 90% 85%, rgba(220, 195, 165, 0.35), transparent 55%),
          linear-gradient(175deg, #f9f2e8 0%, #f3e8da 50%, #efe1d0 100%)
        `,
      }}
    />
  );
}

export default Component;
