"use client";
import { useState } from "react";
import { createPhotoAction } from "@/app/actions/manage";

export default function PhotoCreateForm() {
  const [image, setImage] = useState(""); const [uploading, setUploading] = useState(false); const [notice, setNotice] = useState("");
  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    setUploading(true); setNotice("");
    const body = new FormData(); body.set("file", file);
    try { const response = await fetch("/api/photos/upload", { method: "POST", body }); const result = await response.json(); if (!response.ok) throw new Error(result.error || "Upload failed"); setImage(result.data.url); setNotice("Image uploaded. Save the photograph below to publish it."); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Upload failed"); }
    finally { setUploading(false); }
  }
  return <form action={createPhotoAction} className="manage-form"><div className="form-grid"><label>Title<input name="title" required minLength={2} maxLength={100} /></label><label>URL slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" /></label><label>Category<input name="category" required /></label><label>Location<input name="location" required /></label><label>Year<input name="year" required pattern="20[0-9]{2}" /></label><label>Image URL<input name="image" value={image} onChange={e => setImage(e.target.value)} required /></label></div><label>Upload an image (JPG, PNG or WebP, up to 8 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={uploading} /></label>{notice && <p className="form-hint" role="status">{uploading ? "Uploading…" : notice}</p>}<label>Story<textarea name="description" rows={3} required minLength={10} maxLength={1200} /></label><label className="checkbox-label"><input type="checkbox" name="featured" /> Show on the home page</label><button className="button button-dark" type="submit">Add photograph</button></form>;
}
