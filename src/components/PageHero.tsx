import { Reveal } from "./Reveal";
export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="relative bg-charcoal text-ivory on-dark pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden grain">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(120,128,58,.28),transparent_60%)]" />
      <div className="container-x relative">
        <Reveal>
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 className="text-5xl md:text-7xl max-w-4xl">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg text-ivory/75 leading-relaxed">{text}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
