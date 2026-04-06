import Countdown from "@/components/Countdown";
import Reveal from "@/components/Reveal";
import SiteNavigation21st from "@/components/SiteNavigation21st";
import ImposingHeroScroll from "@/components/ImposingHeroScroll";
import StoryScroll from "@/components/StoryScroll";
import GalleryScroll from "@/components/GalleryScroll";
import ParallaxImage from "@/components/ParallaxImage";
import { LocationMap } from "@/components/ui/expand-map";
import RsvpForm from "@/components/RsvpForm";

const schedule = [
  { time: "16h00", title: "Cérémonie laïque", detail: "Jardin du château, sous les oliviers centenaires" },
  { time: "18h00", title: "Cocktail", detail: "Terrasse sud et cour intérieure" },
  { time: "20h30", title: "Dîner", detail: "Orangerie aux chandelles" },
  { time: "23h30", title: "Soirée dansante", detail: "Pavillon des lumières" },
];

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

      {/* ── Hero ── */}
      <ImposingHeroScroll />

      {/* ── Notre Histoire (GSAP horizontal pin) ── */}
      <StoryScroll />

      {/* ── Programme du Jour J ── */}
      <section id="jour-j" className="relative px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
        <div className="mx-auto grid w-full max-w-[1200px] gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Programme card */}
          <Reveal variant="fade-right" distance={80}>
            <article className="rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)] sm:p-10">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Programme</p>
              <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl">
                Le déroulé de la journée
              </h2>
              <div className="mt-8 space-y-4">
                {schedule.map((item, i) => (
                  <Reveal key={item.time} variant="fade-up" delay={i * 120} distance={30}>
                    <div className="grid items-start gap-2 rounded-2xl border border-[#e5d7c6] bg-[#f6f1e9] p-4 sm:grid-cols-[88px_1fr]">
                      <p className="font-semibold tabular-nums tracking-wide text-[#8f5f3d]">{item.time}</p>
                      <div>
                        <p className="font-medium text-[#4f3a2a]">{item.title}</p>
                        <p className="mt-1 text-sm text-[#6d5542]">{item.detail}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Lieu card + map */}
          <Reveal variant="fade-left" delay={150} distance={80}>
            <div className="grid gap-6">
              <article className="rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Lieu</p>
                <h3 className="mt-4 font-serif text-3xl text-[#3f2d21]">Château de Lumière</h3>
                <p className="mt-3 leading-8 text-[#6d5542]">
                  14 route des Oliviers, 84100 Orange
                  <br />
                  Accès parking invités à l&apos;entrée nord
                </p>
                <a
                  href="https://maps.google.com/?q=Chateau+de+Lumiere+Provence"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#c8ae94] px-5 py-2.5 text-sm tracking-wide text-[#6d5542] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#8f5f3d] hover:text-[#8f5f3d] active:scale-[0.98]"
                >
                  Ouvrir l&apos;itinéraire
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </article>

              <div className="flex justify-center sm:justify-start">
                <LocationMap
                  location="Château de Lumière"
                  coordinates="44.1384° N, 4.8077° E"
                  className="scale-90 sm:scale-100"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Grande image parallax de transition ── */}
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

      {/* ── Galerie (GSAP horizontal pin) ── */}
      <div className="mt-28 lg:mt-36">
        <GalleryScroll />
      </div>

      {/* ── Compte à rebours ── */}
      <section className="px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
        <Reveal variant="scale">
          <div className="mx-auto w-full max-w-[1200px] rounded-[2.5rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_24px_64px_rgba(109,85,66,0.1)] sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <Reveal variant="fade-right" distance={40}>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Compte à rebours</p>
                  <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl lg:text-6xl">
                    Le jour approche
                  </h2>
                  <p className="mt-5 max-w-[45ch] leading-8 text-[#6d5542]">
                    Plus que quelques instants avant de célébrer ensemble ce moment inoubliable.
                  </p>
                </Reveal>
              </div>
              <div>
                <Countdown targetDate="2027-06-21T16:00:00" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Infos Pratiques ── */}
      <section id="infos" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto w-full max-w-[1200px]">
          <Reveal variant="blur" distance={40}>
            <div className="mb-16 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Informations pratiques</p>
              <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl lg:text-6xl">
                Tout ce qu&apos;il faut savoir
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            <Reveal variant="fade-up" delay={0} distance={60}>
              <article className="h-full rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_16px_48px_rgba(109,85,66,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:shadow-[0_24px_64px_rgba(109,85,66,0.14)]">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-[#e5d7c6] bg-[#f6f1e9]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.38 3.46 16 2 12 3.46 8 2 3.62 3.46a2 2 0 0 0-1.34 1.89v13.3a2 2 0 0 0 2.26 1.98L8 20l4-1.46L16 20l3.46.63a2 2 0 0 0 2.26-1.98V5.35a2 2 0 0 0-1.34-1.89Z" />
                    <path d="M12 2v18.54" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-[#3f2d21]">Dress code</h3>
                <p className="mt-3 leading-7 text-[#6d5542]">
                  Tenue de cocktail élégante. Les tons crème, beige, doré et terre sont les bienvenus. On vous laisse
                  interpréter avec style.
                </p>
              </article>
            </Reveal>

            <Reveal variant="fade-up" delay={150} distance={60}>
              <article className="h-full rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_16px_48px_rgba(109,85,66,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:shadow-[0_24px_64px_rgba(109,85,66,0.14)]">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-[#e5d7c6] bg-[#f6f1e9]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
                    <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
                    <path d="M12 4v6" />
                    <path d="M2 20h20" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-[#3f2d21]">Hébergement</h3>
                <p className="mt-3 leading-7 text-[#6d5542]">
                  Un bloc de chambres est réservé à l&apos;Hôtel des Oliviers, à 5 minutes du château.
                  Code de réservation&nbsp;: <span className="font-medium text-[#8f5f3d]">EG2027</span>.
                </p>
              </article>
            </Reveal>

            <Reveal variant="fade-up" delay={300} distance={60}>
              <article className="h-full rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_16px_48px_rgba(109,85,66,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:shadow-[0_24px_64px_rgba(109,85,66,0.14)]">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-[#e5d7c6] bg-[#f6f1e9]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m15 9-6 6" />
                    <path d="m9 9 6 6" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-[#3f2d21]">Restrictions</h3>
                <p className="mt-3 leading-7 text-[#6d5542]">
                  Le lieu n&apos;est pas adapté aux enfants de moins de 10 ans. Merci de bien vouloir
                  nous prévenir en cas d&apos;allergies alimentaires via le formulaire RSVP.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── RSVP ── */}
      <section id="rsvp" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
        <div className="mx-auto grid w-full max-w-[1200px] gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <Reveal variant="fade-right" distance={80}>
            <article className="rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)] sm:p-10">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">RSVP</p>
              <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl">
                Confirmez avant le 20 mai 2027
              </h2>
              <p className="mt-5 max-w-[45ch] leading-8 text-[#6d5542]">
                Merci d&apos;indiquer votre présence, le nombre d&apos;invités et vos éventuelles restrictions alimentaires.
              </p>
              <div className="mt-10 space-y-3 text-sm text-[#7e6652]">
                <p className="font-medium text-[#6d5542]">Contact organisation</p>
                <a className="flex items-center gap-2 transition-colors duration-300 hover:text-[#8f5f3d]" href="mailto:contact@emma-gabriel.fr">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  contact@emma-gabriel.fr
                </a>
                <a className="flex items-center gap-2 transition-colors duration-300 hover:text-[#8f5f3d]" href="tel:+33612345678">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                  +33 6 12 34 56 78
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal variant="fade-left" delay={150} distance={80}>
            <RsvpForm />
          </Reveal>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[#d9c7b1]/70 px-5 py-20 sm:px-8 lg:px-12">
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
              <a href="#histoire" className="transition-colors duration-300 hover:text-[#8f5f3d]">
                Notre histoire
              </a>
              <a href="#jour-j" className="transition-colors duration-300 hover:text-[#8f5f3d]">
                Jour J
              </a>
              <a href="#galerie" className="transition-colors duration-300 hover:text-[#8f5f3d]">
                Galerie
              </a>
              <a href="#rsvp" className="transition-colors duration-300 hover:text-[#8f5f3d]">
                RSVP
              </a>
            </div>
          </div>
        </Reveal>
      </footer>
    </main>
  );
}
