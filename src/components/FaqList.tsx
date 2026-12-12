export function FaqList({ faqs, heading = "Questions businesses ask" }: { faqs: [string, string][]; heading?: string }) {
  return (
    <section id="faq" className="py-20 scroll-mt-24">
      <div className="container-x max-w-4xl">
        <p className="eyebrow mb-4">FAQ</p>
        <h2 className="text-4xl md:text-5xl mb-10">{heading}</h2>
        <div className="divide-y divide-charcoal/15 border-y border-charcoal/15">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between gap-6 text-lg font-semibold">
                <span>{q}</span>
                <span aria-hidden className="text-orange-deep transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-charcoal/80 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
