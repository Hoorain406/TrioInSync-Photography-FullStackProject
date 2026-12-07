import type { Photo } from "@prisma/client";
import { updatePhotoAction, deletePhotoAction } from "@/app/actions/manage";

export default function PhotoEditCard({ photo, canDelete = false }: { photo: Photo; canDelete?: boolean }) {
  return <article className="manage-card"><form action={updatePhotoAction} className="manage-form">
    <input type="hidden" name="id" value={photo.id} />
    <div className="form-grid"><label>Title<input name="title" defaultValue={photo.title} required /></label><label>URL slug<input name="slug" defaultValue={photo.slug} required /></label><label>Category<input name="category" defaultValue={photo.category} required /></label><label>Location<input name="location" defaultValue={photo.location} required /></label><label>Year<input name="year" defaultValue={photo.year} required /></label><label>Image URL<input name="image" defaultValue={photo.image} required /></label></div>
    <label>Story<textarea name="description" defaultValue={photo.description} rows={3} required /></label><label className="checkbox-label"><input type="checkbox" name="featured" defaultChecked={photo.featured} /> Show on the home page</label><button className="button button-dark" type="submit">Save photograph</button>
  </form>{canDelete && <form action={deletePhotoAction}><input type="hidden" name="id" value={photo.id} /><button className="button button-outline" type="submit">Delete photograph</button></form>}</article>;
}
