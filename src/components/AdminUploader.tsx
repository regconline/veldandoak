"use client";
import { useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { safeFileName } from "@/lib/util";

export function AdminUploader({ currentCover }: { currentCover?: string }) {
  const [cover, setCover] = useState(currentCover || "");
  const [paths, setPaths] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function up(files: FileList | null, asCover: boolean) {
    if (!files?.length) return;
    setBusy(true); setMsg("Uploading…");
    const sb = createBrowserSupabase();
    const done: string[] = [];
    for (const f of Array.from(files)) {
      const p = `items/${crypto.randomUUID()}-${safeFileName(f.name)}`;
      const { error } = await sb.storage.from("portfolio").upload(p, f, { contentType: f.type, upsert: false });
      if (error) { setMsg(`Upload failed for ${f.name}: ${error.message}`); setBusy(false); return; }
      done.push(p);
    }
    if (asCover) setCover(done[0]); else setPaths((x) => [...x, ...done]);
    setMsg(`${done.length} file(s) uploaded. Click Save to attach.`); setBusy(false);
  }
  return (
    <div className="space-y-3">
      <input type="hidden" name="cover_image_path" value={cover} />
      <input type="hidden" name="new_images" value={paths.join("\n")} />
      <div><label className="label">Cover image</label><input type="file" accept="image/*" className="input" disabled={busy} onChange={(e) => up(e.target.files, true)} />{cover && <p className="text-xs mt-1 text-charcoal/60 break-all">Current: {cover}</p>}</div>
      <div><label className="label">Add gallery images</label><input type="file" accept="image/*" multiple className="input" disabled={busy} onChange={(e) => up(e.target.files, false)} />{paths.length > 0 && <p className="text-xs mt-1 text-charcoal/60">{paths.length} new image(s) ready</p>}</div>
      {msg && <p role="status" className="text-sm">{msg}</p>}
    </div>
  );
}
