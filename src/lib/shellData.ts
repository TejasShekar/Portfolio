/**
 * The build-resolved slice of the shell's data, and the two ends of the pipe that carries it.
 *
 * The contribution figures cannot change after the build — they come from a committed
 * snapshot, never a fetch. Importing `lib/contrib` from a client script to re-derive them
 * pulled all 1,096 daily records (703 of them zeros) into the bundle: 55 KB shipped so the
 * browser could recompute four totals and a 52x7 grid that were already known at build time.
 *
 * So it travels as data instead. `serialise` writes it into a <script type="application/json">
 * element; `read` pulls it back out. Keeping both halves in one module is the point — the
 * shape, the selector and the escaping rule cannot drift apart if there is only one copy.
 */
import type { ShellData } from './shell';

/** Exactly the fields the build knows and the client would otherwise recompute. */
export type ShellSnapshot = Pick<ShellData, 'totals' | 'byYear' | 'capturedOn' | 'grid'>;

/** Marks the payload element. Both ends import this rather than repeating a string literal. */
export const SHELL_DATA_SELECTOR = '[data-shell-data]';

/**
 * Build-time. Escapes `<` because a `</script>` sequence inside the JSON would terminate the
 * host <script> element and dump the rest of the payload into the document as markup. `<`
 * is an ordinary character escape in JSON, so parsers see no difference. Today's data is all
 * numbers and ISO dates and could not trigger it — this is here so that stays true for free.
 */
export function serialise(snapshot: ShellSnapshot): string {
  return JSON.stringify(snapshot).replace(/</g, '\\u003c');
}

/**
 * Client-side. Returns null rather than throwing: this runs at module scope, so a hard failure
 * would take down every other listener registered in the same script. Callers decide what a
 * missing payload means for them.
 */
export function read(): ShellSnapshot | null {
  const el = document.querySelector(SHELL_DATA_SELECTOR);
  if (!el?.textContent) return null;
  try {
    return JSON.parse(el.textContent) as ShellSnapshot;
  } catch {
    return null;
  }
}
