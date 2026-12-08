export function Field({ label, error, children, hint }: { label: string; error?: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-charcoal/55">{hint}</p>}
      {error && <p role="alert" className="mt-1 text-xs text-orange-deep font-medium">{error}</p>}
    </div>
  );
}
export function Success({ reference, kind }: { reference: string; kind: string }) {
  return (
    <div role="status" className="bg-white border border-olive/40 p-8 md:p-12 text-center">
      <p className="eyebrow mb-3">Received</p>
      <h2 className="text-4xl md:text-5xl">Thank you. We have your {kind}.</h2>
      <p className="mt-5 text-lg">Your reference number is</p>
      <p className="font-display text-5xl text-orange-deep mt-1">{reference}</p>
      <p className="mt-6 text-charcoal/70 max-w-lg mx-auto">{kind === "booking request" ? "Your date is not confirmed until we approve it. We will contact you to confirm or suggest another date." : "We will review your request and respond with a written quotation. No price is confirmed until you receive it."} Please keep your reference for any follow-up.</p>
    </div>
  );
}
