import Link from "next/link";
import { waLink } from "@/lib/site";
import { Reveal } from "./Reveal";
export function CtaBand({ heading = "LET'S MAKE SOMETHING WORTH WATCHING.", text = "Whether you need professional photography, a brand film or consistent monthly content, let's bring your vision to life.", waMessage, quoteHref = "/quote" }: { heading?: string; text?: string; waMessage?: string; quoteHref?: string }) {
  return (
    <section className="relative bg-olive-dark text-ivory on-dark py-24 overflow-hidden grain">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(232,96,26,.35),transparent_60%)]" />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="text-4xl md:text-6xl max-w-3xl mx-auto">{heading}</h2>
          <p className="mt-6 max-w-xl mx-auto text-ivory/80 text-lg">{text}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={quoteHref} data-track="cta_request_quote" className="btn btn-primary">Request a Quote</Link>
            <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" data-track="cta_whatsapp" className="btn btn-ghost">WhatsApp Our Team</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
