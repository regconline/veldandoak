import { notFound } from "next/navigation";
import { getCtx, isAdmin } from "@/lib/admin";
import { AdminUploader } from "@/components/AdminUploader";
import { deletePortfolio, deletePortfolioImage, savePortfolio } from "../../../actions";
import { Card, Flash, H1 } from "../../../ui";

export default async function PortfolioEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<any> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { sb, profile } = await getCtx();
  const { data: cats } = await sb.from("portfolio_categories").select("id,name").order("sort_order");
  const isNew = id === "new";
  const { data: p } = isNew ? { data: null } : await sb.from("portfolio_items").select("*, portfolio_images(id,storage_path,sort_order)").eq("id", id).maybeSingle();
  if (!isNew && !p) notFound();
  return (
    <>
      <H1>{isNew ? "Add project" : p.title}</H1><Flash sp={sp} />
      <form action={savePortfolio} className="grid lg:grid-cols-3 gap-6"><input type="hidden" name="id" value={id} />
        <Card className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="label">Title *</label><input name="title" defaultValue={p?.title} required className="input" /></div>
          <div><label className="label">Slug</label><input name="slug" defaultValue={p?.slug} className="input" placeholder="auto" /></div>
          <div><label className="label">Category</label><select name="category_id" defaultValue={p?.category_id || ""} className="input"><option value="">None</option>{(cats || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div><label className="label">Client name</label><input name="client_name" defaultValue={p?.client_name || ""} className="input" /></div>
          <div><label className="label">Project date</label><input type="date" name="project_date" defaultValue={p?.project_date || ""} className="input" /></div>
          <div className="sm:col-span-2"><label className="label">Description</label><textarea name="description" rows={5} defaultValue={p?.description || ""} className="input" /></div>
          <div className="sm:col-span-2"><label className="label">Video embed URL (YouTube or Vimeo embed link)</label><input name="embed_url" className="input" placeholder="https://www.youtube.com/embed/…" /></div>
          <div><label className="label">SEO title</label><input name="seo_title" defaultValue={p?.seo_title || ""} className="input" /></div>
          <div><label className="label">SEO description</label><input name="seo_description" defaultValue={p?.seo_description || ""} className="input" /></div>
        </Card>
        <div className="space-y-6">
          <Card><AdminUploader currentCover={p?.cover_image_path || ""} /></Card>
          <Card className="space-y-2 text-sm">
            <label className="flex gap-2"><input type="checkbox" name="show_client_name" defaultChecked={p?.show_client_name} />Show client name publicly (only with permission)</label>
            <label className="flex gap-2"><input type="checkbox" name="featured" defaultChecked={p?.featured} />Featured on homepage</label>
            <label className="flex gap-2"><input type="checkbox" name="published" defaultChecked={p?.published} />Published</label>
            <button className="btn btn-dark w-full mt-3">Save</button>
          </Card>
        </div>
      </form>
      {!isNew && (p.portfolio_images || []).length > 0 && <Card className="mt-6"><h2 className="text-2xl mb-3">Gallery images</h2><ul className="text-sm space-y-2">{p.portfolio_images.map((im: any) => <li key={im.id} className="flex items-center gap-3"><span className="break-all">{im.storage_path}</span><form action={deletePortfolioImage}><input type="hidden" name="id" value={im.id} /><input type="hidden" name="item" value={p.id} /><button className="underline text-orange-deep">Remove</button></form></li>)}</ul></Card>}
      {!isNew && isAdmin(profile.role) && <form action={deletePortfolio} className="mt-6"><input type="hidden" name="id" value={p.id} /><button className="text-sm underline text-orange-deep">Delete project</button></form>}
    </>
  );
}
