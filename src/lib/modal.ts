// The dialog that a recommendation grows into. Both designs use it, each with its own look.

/** Opens it with the page behind held still, so only the dialog can scroll. */
function open(dialog: HTMLDialogElement) {
  if (dialog.open) return;
  const page = document.documentElement;
  // hiding the page's scrollbar must not make the page wider
  page.style.paddingRight = `${innerWidth - page.clientWidth}px`;
  page.style.overflow = 'hidden';
  dialog.addEventListener('close', () => {
    page.style.overflow = '';
    page.style.paddingRight = '';
  }, { once: true });
  dialog.showModal();
}

/**
 * Each note has a `.more` button, and a `details` that it replaces. `fill` puts the note's text into the dialog.
 * `name` is the view transition: the note and the dialog share it, so the browser grows one into the other.
 * Returns `turn`: the open dialog now shows this other note, and will shrink back into it.
 */
export function growNotes(dialog: HTMLDialogElement, notes: Iterable<HTMLElement>, name: string, fill: (note: HTMLElement) => void) {
  let opened: HTMLElement | undefined;

  const morph = async (from: HTMLElement, to: HTMLElement, change: () => void) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
    from.style.viewTransitionName = name;
    const run = document.startViewTransition(() => {
      from.style.viewTransitionName = '';
      change();
      to.style.viewTransitionName = name;
    });
    run.ready.catch(() => {}); // skipped, because the next one started
    await run.finished.catch(() => {});
    to.style.viewTransitionName = '';
  };
  const close = () => {
    const note = opened;
    if (!note || !dialog.open) return;
    opened = undefined;
    // do not wait for the `close` event in here: the browser holds it back until the update is done
    morph(dialog, note, () => {
      note.style.visibility = ''; // before closing, so focus can return to its button
      dialog.close();
      note.querySelector<HTMLElement>('.more')!.focus({ preventScroll: true }); // it may not be the one that was opened
    });
  };

  for (const note of notes) {
    const button = note.querySelector<HTMLButtonElement>('.more')!;
    note.querySelector('details')!.hidden = true;
    button.hidden = false;
    button.addEventListener('click', () => {
      opened = note;
      morph(note, dialog, () => {
        note.style.visibility = 'hidden'; // it became the dialog
        open(dialog);
        fill(note); // after opening: a closed dialog has no size, so nothing in it can be scrolled into place
        dialog.scrollTop = 0;
      });
    });
  }
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || (e.target as Element).closest('[data-close]')) close(); // the backdrop, or the button
  });
  dialog.addEventListener('cancel', (e) => { // Esc
    e.preventDefault();
    close();
  });
  // the browser may close it by itself, without the steps above
  dialog.addEventListener('close', () => {
    if (opened) opened.style.visibility = '';
    opened = undefined;
  });

  return (note: HTMLElement) => {
    if (!opened || opened === note) return;
    opened.style.visibility = '';
    note.style.visibility = 'hidden';
    opened = note;
  };
}
