// Opens a native modal with the page behind it held still, so only the modal can scroll.
export function openModal(dialog: HTMLDialogElement) {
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
