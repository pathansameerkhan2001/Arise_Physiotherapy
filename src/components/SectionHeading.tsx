export function SectionHeading({ title, intro, light }: { title: string; intro: string; light?: boolean }) {
  return (
    <div className="reveal flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex shrink-0 items-center gap-5">
        <span className="h-[3px] w-10 shrink-0 rounded-full bg-orange md:w-16" aria-hidden="true" />
        <h2 className="display text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
      </div>
      <p
        className={`max-w-md text-lg lg:border-l-2 lg:border-orange lg:pl-6 ${light ? "text-white/85" : "text-navy/85"}`}
      >
        {intro}
      </p>
    </div>
  );
}
