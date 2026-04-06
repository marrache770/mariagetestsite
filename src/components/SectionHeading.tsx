type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle: string;
};

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="inline-flex rounded-full border border-[#ddc7ab]/60 bg-[#f8efe4] px-4 py-1 text-[11px] uppercase tracking-[0.2em] text-[#9f7f58]">
        {label}
      </span>
      <h2 className="mt-5 font-serif text-4xl leading-tight text-[#4f3722] md:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-[#7f6346]">{subtitle}</p>
    </div>
  );
}
