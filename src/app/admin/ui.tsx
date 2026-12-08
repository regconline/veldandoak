export function Flash({ sp }: { sp: { error?: string; saved?: string; denied?: string } }) {
  return <>
    {sp.error && <p role="alert" className="mb-4 bg-orange/15 text-orange-deep p-3 text-sm">{sp.error}</p>}
    {sp.saved && <p role="status" className="mb-4 bg-olive/20 text-olive-deep p-3 text-sm">Saved.</p>}
    {sp.denied && <p role="alert" className="mb-4 bg-orange/15 text-orange-deep p-3 text-sm">Your role does not have access to that area.</p>}
  </>;
}
export const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`bg-white border border-charcoal/10 p-5 ${className}`}>{children}</div>;
export const H1 = ({ children }: { children: React.ReactNode }) => <h1 className="text-4xl mb-6">{children}</h1>;
export const STATUS_STYLE: Record<string, string> = { new: "bg-orange/20 text-orange-deep", pending: "bg-orange/20 text-orange-deep", approved: "bg-olive/25 text-olive-deep", completed: "bg-olive/25 text-olive-deep", declined: "bg-charcoal/10 text-charcoal/70", cancelled: "bg-charcoal/10 text-charcoal/70" };
export const Badge = ({ s }: { s: string }) => <span className={`px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${STATUS_STYLE[s] || "bg-sand text-charcoal/80"}`}>{s.replace(/_/g, " ")}</span>;
export const dt = (d?: string | null) => (d ? new Intl.DateTimeFormat("en-ZA", { timeZone: "Africa/Johannesburg", dateStyle: "medium", timeStyle: "short" }).format(new Date(d)) : "");
