/** `role` is who wrote it, seen from Tejas's side. Shown as "role, company". */
export type Note = { company: string; quote: string; full: string[]; role: string; placeholder?: boolean };
/** A placeholder is only for laying out the page: a made-up recommendation must never be published. */
export const publishable = (notes: Note[], dev: boolean) => notes.filter((n) => dev || !n.placeholder);
