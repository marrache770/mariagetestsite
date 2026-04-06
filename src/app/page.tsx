import SiteNavigation21st from "@/components/SiteNavigation21st";
import ImposingHeroScroll from "@/components/ImposingHeroScroll";
import StoryScroll from "@/components/StoryScroll";
import ProgrammeSection from "@/components/ProgrammeSection";
import ParallaxImage from "@/components/ParallaxImage";
import GalleryScroll from "@/components/GalleryScroll";
import CountdownSection from "@/components/CountdownSection";
import InfosSection from "@/components/InfosSection";
import RsvpSection from "@/components/RsvpSection";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main className="relative bg-transparent text-[#4f3a2a]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#4f3a2a] focus:px-4 focus:py-2 focus:text-sm focus:text-[#f8f4ed]"
      >
        Aller au contenu
      </a>

      <SiteNavigation21st revealAfterViewport={0.95} />

      {/* 1 ── Hero (Framer Motion parallax) */}
      <ImposingHeroScroll />

      {/* 2 ── Notre Histoire (GSAP horizontal pin) */}
      <StoryScroll />

      {/* 3 ── Programme + Lieu (GSAP pin + stagger timeline) */}
      <ProgrammeSection />

      {/* 4 ── Image parallaxe de transition */}
      <Reveal variant="scale" distance={0}>
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1920&q=80"
            alt="Vue du château au coucher du soleil"
            className="h-[50vh] w-full rounded-[2.5rem] border border-[#d9c7b1] shadow-[0_30px_80px_rgba(109,85,66,0.15)] md:h-[60vh]"
            speed={20}
            sizes="100vw"
          />
        </div>
      </Reveal>

      {/* 5 ── Galerie (GSAP horizontal pin) */}
      <div className="mt-28 lg:mt-36">
        <GalleryScroll />
      </div>

      {/* 6 ── Compte à rebours (GSAP pin + scale reveal) */}
      <CountdownSection />

      {/* 7 ── Infos Pratiques (GSAP pin + card fan-out) */}
      <InfosSection />

      {/* 8 ── RSVP (GSAP pin + split entrance) */}
      <RsvpSection />

      {/* 9 ── Footer */}
      <footer className="relative z-20 border-t border-[#d9c7b1]/70 bg-[var(--background)] px-5 py-20 sm:px-8 lg:px-12">
        <Reveal variant="fade-up" distance={30}>
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 text-sm text-[#6d5542] md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-serif text-3xl text-[#3f2d21]">Emma &amp; Gabriel</p>
              <p className="mt-3 leading-7">
                21 juin 2027 &mdash; Château de Lumière, Provence
              </p>
              <p className="mt-1 text-xs text-[#9f8c78]">
                Fait avec amour pour nos proches
              </p>
            </div>
            <div className="flex gap-6 text-xs uppercase tracking-[0.12em]">
              <a href="#histoire" className="transition-colors duration-300 hover:text-[#8f5f3d]">Notre histoire</a>
              <a href="#jour-j" className="transition-colors duration-300 hover:text-[#8f5f3d]">Jour J</a>
              <a href="#galerie" className="transition-colors duration-300 hover:text-[#8f5f3d]">Galerie</a>
              <a href="#rsvp" className="transition-colors duration-300 hover:text-[#8f5f3d]">RSVP</a>
            </div>
          </div>
        </Reveal>
      </footer>
    </main>
  );
}
