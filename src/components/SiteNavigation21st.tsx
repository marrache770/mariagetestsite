"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#histoire", label: "Notre histoire" },
  { href: "#jour-j", label: "Jour J" },
  { href: "#galerie", label: "Galerie" },
  { href: "#infos", label: "Infos" },
  { href: "#rsvp", label: "RSVP" },
];

interface SiteNavigation21stProps {
  revealAfterViewport?: number;
}

export default function SiteNavigation21st({ revealAfterViewport = 0 }: SiteNavigation21stProps) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(revealAfterViewport <= 0);

  useEffect(() => {
    if (revealAfterViewport <= 0) {
      setVisible(true);
      return;
    }

    const onScroll = () => {
      const threshold = window.innerHeight * revealAfterViewport;
      const shouldShow = window.scrollY >= threshold;
      setVisible(shouldShow);
      if (!shouldShow) setOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [revealAfterViewport]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 px-5 pt-4 transition-all duration-500 sm:px-8 lg:px-12 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between rounded-full border border-[#d9c7b1]/70 bg-[#fff9f0]/65 px-5 py-3 shadow-[0_10px_30px_rgba(109,85,66,0.08)] backdrop-blur-md">
          <p className="font-serif text-lg tracking-tight text-[#3f2d21] sm:text-xl">Emma &amp; Gabriel</p>

          <nav className="hidden items-center gap-2 text-sm tracking-wide text-[#6d5542] md:flex">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-[#f3e6d7] hover:text-[#8f5f3d]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ccb59d] bg-[#fff9f0] text-[#6d5542] md:hidden"
            aria-label="Ouvrir le menu"
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0.5 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-2.5 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "-translate-y-[2px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && visible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#3f2d21]/40 backdrop-blur-sm md:hidden"
          >
            <motion.nav
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="mx-5 mt-6 rounded-[1.8rem] border border-[#d9c7b1] bg-[#fff9f0] p-6 shadow-[0_18px_45px_rgba(109,85,66,0.2)]"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-serif text-lg text-[#3f2d21]">Menu</p>
                <button type="button" onClick={() => setOpen(false)} className="text-sm text-[#6d5542]">
                  Fermer
                </button>
              </div>
              <ul className="space-y-3">
                {links.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-2xl border border-[#e2d2bf] bg-[#fbf7f1] px-4 py-3 text-[#4f3a2a]"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
