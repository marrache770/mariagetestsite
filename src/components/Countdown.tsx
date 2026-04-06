"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CountdownProps = {
  targetDate: string;
};

type TimeLeft = {
  jours: number;
  heures: number;
  minutes: number;
  secondes: number;
};

function getTimeLeft(targetDate: Date): TimeLeft {
  const difference = targetDate.getTime() - Date.now();
  if (difference <= 0) return { jours: 0, heures: 0, minutes: 0, secondes: 0 };
  return {
    jours: Math.floor(difference / (1000 * 60 * 60 * 24)),
    heures: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    secondes: Math.floor((difference / 1000) % 60),
  };
}

const labels: (keyof TimeLeft)[] = ["jours", "heures", "minutes", "secondes"];

export default function Countdown({ targetDate }: CountdownProps) {
  const target = useMemo(() => new Date(targetDate), [targetDate]);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(target));
    const timer = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll("[data-countdown-card]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {labels.map((label) => (
        <div
          key={label}
          data-countdown-card
          className="rounded-[1.5rem] border border-[#ddc7ab]/45 bg-[#fffdf8] p-6 text-center shadow-[0_18px_45px_rgba(190,154,109,0.1)]"
        >
          <p className="font-serif text-4xl tabular-nums text-[#7e5b38] sm:text-5xl">
            {timeLeft ? String(timeLeft[label]).padStart(2, "0") : "--"}
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#9f7f58]">{label}</p>
        </div>
      ))}
    </div>
  );
}
