"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: "fade-up" | "fade-left" | "fade-right" | "scale" | "blur";
  scrub?: boolean;
  duration?: number;
  distance?: number;
};

export default function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "fade-up",
  scrub = false,
  duration = 1,
  distance = 60,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const from: gsap.TweenVars = { opacity: 0 };
    const to: gsap.TweenVars = {
      opacity: 1,
      duration,
      delay: delay / 1000,
      ease: "power3.out",
    };

    switch (variant) {
      case "fade-up":
        from.y = distance;
        to.y = 0;
        break;
      case "fade-left":
        from.x = distance;
        to.x = 0;
        break;
      case "fade-right":
        from.x = -distance;
        to.x = 0;
        break;
      case "scale":
        from.scale = 0.85;
        to.scale = 1;
        break;
      case "blur":
        from.filter = "blur(12px)";
        from.y = distance * 0.5;
        to.filter = "blur(0px)";
        to.y = 0;
        break;
    }

    gsap.set(el, from);

    const tween = gsap.to(el, {
      ...to,
      scrollTrigger: scrub
        ? {
            trigger: el,
            start: "top 90%",
            end: "top 40%",
            scrub: 1,
          }
        : {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, variant, scrub, duration, distance]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
