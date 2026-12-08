import Link from "next/link";
export default function NotFound() {
  return (
    <section className="bg-charcoal text-ivory min-h-[80vh] grid place-items-center text-center px-6 pt-24">
      <div><p className="eyebrow !text-orange mb-4">404</p><h1 className="text-6xl md:text-8xl">Lost in the veld.</h1><p className="mt-5 text-ivory/70">That page could not be found.</p><Link href="/" className="btn btn-primary mt-8">Back home</Link></div>
    </section>
  );
}
