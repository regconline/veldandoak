import { getCtx, isAdmin } from "@/lib/admin";
import { DEFAULT_CONTENT } from "@/lib/site";
import { saveContent, saveSettings } from "../../actions";
import { Card, Flash, H1 } from "../../ui";

const FIELDS: [string, string, number][] = [
  ["content.home.hero_headline", "Homepage headline", 2], ["content.home.hero_text", "Homepage hero text", 3], ["content.home.intro_heading", "Intro heading", 2], ["content.home.intro", "Intro text", 6],
  ["content.home.cta_heading", "Final call to action heading", 2], ["content.home.cta_text", "Final call to action text", 3], ["content.about.story", "About: our story", 8],
  ["content.about.vision", "About: vision", 3], ["content.about.mission", "About: mission", 3], ["content.about.values", "About: values (one per line)", 5], ["content.about.founder", "About: founder text", 4],
  ["content.legal.privacy", "Privacy policy (blank = draft default)", 12], ["content.legal.terms", "Terms & conditions (blank = draft default)", 12],
];
export default async function ContentAdmin({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams;
  const { sb, profile } = await getCtx();
  const { data } = await sb.from("site_settings").select("key,value");
  const m: Record<string, any> = {};
  (data || []).forEach((r) => (m[r.key] = r.value));
  const social = m.social || {}, hero = m.hero || {}, maps = m.maps || {};
  return (
    <>
      <H1>Site content</H1><Flash sp={sp} />
      <form action={saveContent}><Card className="space-y-4">{FIELDS.map(([k, label, rows]) => <div key={k}><label className="label">{label}</label><textarea name={k} rows={rows} defaultValue={typeof m[k] === "string" && m[k] ? m[k] : DEFAULT_CONTENT[k] || ""} className="input" /></div>)}<button className="btn btn-dark">Save content</button></Card></form>
      {isAdmin(profile.role) && (
        <form action={saveSettings} className="mt-8"><Card className="space-y-4">
          <h2 className="text-2xl">Social links, hero video and map</h2>
          <p className="text-sm text-charcoal/65">Only full https links are shown on the website. Leave blank to hide.</p>
          <div className="grid sm:grid-cols-2 gap-3">{["facebook", "instagram", "tiktok", "youtube", "linkedin"].map((k) => <div key={k}><label className="label capitalize">{k} URL</label><input name={`social_${k}`} defaultValue={social[k] || ""} className="input" placeholder="https://" /></div>)}</div>
          <div><label className="label">Hero background video URL (MP4, optional)</label><input name="hero_video_url" defaultValue={hero.video_url || ""} className="input" placeholder="https://… .mp4 (use footage you own or have licensed)" /></div>
          <div className="grid sm:grid-cols-2 gap-3"><div><label className="label">Google Maps link</label><input name="maps_link" defaultValue={maps.link || ""} className="input" placeholder="https://" /></div><div><label className="label">Google Maps embed URL</label><input name="maps_embed" defaultValue={maps.embed_url || ""} className="input" placeholder="https://www.google.com/maps/embed?…" /></div></div>
          <label className="flex gap-2 text-sm"><input type="checkbox" name="maps_verified" defaultChecked={maps.verified} />Address verified on the map (show embedded map)</label>
          <button className="btn btn-dark">Save settings</button>
        </Card></form>
      )}
    </>
  );
}
