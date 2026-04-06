"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    alt: "Décoration florale élégante",
  },
  {
    src: "https://images.unsplash.com/photo-1510070009289-b5bc34383727?auto=format&fit=crop&w=1200&q=80",
    alt: "Lumières dorées en soirée",
  },
  {
    src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80",
    alt: "Détails raffinés de table",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    alt: "Moment complice du couple",
  },
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    alt: "Architecture provençale",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
    alt: "Allée bordée de lavande",
  },
];

export default function GalleryScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const heading = headingRef.current;
    if (!section || !track || !heading) return;

    const totalScroll = track.scrollWidth - window.innerWidth;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heading.querySelectorAll("[data-reveal]"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-gallery-item]").forEach((item, i) => {
        gsap.fromTo(
          item,
          { scale: 0.88, opacity: 0.3 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              containerAnimation: gsap.getById("galleryPin") || undefined,
              start: "left 90%",
              end: "left 50%",
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="galerie"
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[var(--background)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 85% 20%, rgba(232,206,170,0.35), transparent 55%),
            radial-gradient(ellipse 60% 50% at 15% 75%, rgba(215,184,157,0.3), transparent 55%),
            linear-gradient(175deg, #f9f2e8 0%, #f3e8da 50%, #efe1d0 100%)
          `,
        }}
      />

      <div className="relative z-10 flex h-[100dvh] flex-col">
        {/* Header */}
        <div ref={headingRef} className="shrink-0 px-5 pt-20 sm:px-8 lg:px-12 lg:pt-24">
          <div className="mx-auto w-full max-w-[1200px]">
            <p data-reveal className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">
              Galerie
            </p>
            <h2 data-reveal className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl lg:text-6xl">
              L&apos;atmosphère que nous imaginons
            </h2>
            <p data-reveal className="mt-4 max-w-[50ch] leading-8 text-[#6d5542]">
              Chaque détail est pensé pour créer un moment hors du temps.
            </p>
          </div>
        </div>

        {/* Horizontal image track */}
        <div className="relative mt-8 flex flex-1 items-center overflow-hidden lg:mt-10">
          <div
            ref={trackRef}
            className="flex items-center gap-5 px-5 will-change-transform sm:px-8 lg:px-[calc(max(3rem,(100vw-1200px)/2+3rem))]"
          >
            {images.map((img, i) => (
              <div
                key={img.src}
                data-gallery-item
                className={`group relative shrink-0 overflow-hidden rounded-[1.8rem] border border-[#d9c7b1] shadow-[0_20px_55px_rgba(109,85,66,0.12)] ${
                  i % 3 === 0
                    ? "h-[55vh] w-[38vw] md:w-[30vw]"
                    : i % 3 === 1
                      ? "h-[45vh] w-[32vw] md:w-[26vw]"
                      : "h-[50vh] w-[35vw] md:w-[28vw]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="35vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3f2d21]/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-full p-5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0">
                  <p className="text-sm font-medium text-white/90">{img.alt}</p>
                </div>
              </div>
            ))}
            <div className="w-[10vw] shrink-0" />
          </div>
        </div>

        <div className="shrink-0 pb-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#b09a84]">
            Faites défiler pour parcourir
          </p>
        </div>
      </div>
    </section>
  );
}
