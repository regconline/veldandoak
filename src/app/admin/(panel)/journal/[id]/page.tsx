import { notFound } from "next/navigation";
import { getCtx, isAdmin } from "@/lib/admin";
import { deletePost, savePost } from "../../../actions";
import { Card, Flash, H1 } from "../../../ui";

export default async function PostEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<any> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { sb, profile } = await getCtx();
  const { data: cats } = await sb.from("blog_categories").select("id,name");
  const isNew = id === "new";
  const { data: p } = isNew ? { data: null } : await sb.from("blog_posts").select("*").eq("id", id).maybeSingle();
  if (!isNew && !p) notFound();
  return (
    <>
      <H1>{isNew ? "New article" : p.title}</H1><Flash sp={sp} />
      <form action={savePost}><input type="hidden" name="id" value={id} />
        <Card className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="label">Title *</label><input name="title" defaultValue={p?.title} required className="input" /></div>
          <div><label className="label">Slug</label><input name="slug" defaultValue={p?.slug} className="input" placeholder="auto" /></div>
          <div><label className="label">Category</label><select name="category_id" defaultValue={p?.category_id || ""} className="input"><option value="">None</option>{(cats || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="sm:col-span-2"><label className="label">Excerpt</label><textarea name="excerpt" rows={2} defaultValue={p?.excerpt || ""} className="input" /></div>
          <div className="sm:col-span-2"><label className="label">Body (blank line between paragraphs; “## ” heading; “- ” bullet lines)</label><textarea name="body" rows={16} defaultValue={p?.body || ""} className="input font-mono text-sm" /></div>
          <div><label className="label">Author</label><input name="author" defaultValue={p?.author || "VELD AND OAK"} className="input" /></div>
          <div><label className="label">SEO title</label><input name="seo_title" defaultValue={p?.seo_title || ""} className="input" /></div>
          <div className="sm:col-span-2"><label className="label">SEO description</label><input name="seo_description" defaultValue={p?.seo_description || ""} className="input" /></div>
          <label className="flex gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={p?.published} />Published</label>
          <div className="sm:col-span-2"><button className="btn btn-dark">Save article</button></div>
        </Card>
      </form>
      {!isNew && isAdmin(profile.role) && <form action={deletePost} className="mt-6"><input type="hidden" name="id" value={p.id} /><button className="text-sm underline text-orange-deep">Delete article</button></form>}
    </>
  );
}
