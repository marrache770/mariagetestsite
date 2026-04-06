type SiteNavigationProps = {
  title?: string;
};

const links = [
  { href: "#histoire", label: "Notre histoire" },
  { href: "#jour-j", label: "Jour J" },
  { href: "#galerie", label: "Galerie" },
  { href: "#infos", label: "Infos" },
  { href: "#rsvp", label: "RSVP" },
];

export default function SiteNavigation({ title = "Emma & Gabriel" }: SiteNavigationProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#d9c7b1]/70 bg-[#f6f1e9]/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <p className="font-serif text-xl tracking-tight text-[#3f2d21]">{title}</p>
        <nav className="hidden items-center gap-7 text-sm tracking-wide text-[#6d5542] md:flex">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors duration-300 hover:text-[#8f5f3d]">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
