export type Note = { company: string; quote: string; full: string[]; from: string; placeholder?: boolean };
/** A placeholder is only for laying out the page: a made-up recommendation must never be published. */
export const publishable = (notes: Note[], dev: boolean) => notes.filter((n) => dev || !n.placeholder);
