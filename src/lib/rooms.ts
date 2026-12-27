// Shared wiring for the rooms at /under. A room's copy travels in `data-copy`, so the client
// bundle never imports content.ts.
type Copy = Record<string, string>;

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key) => (Object.hasOwn(values, key) ? String(values[key]) : whole));

export function openRoom(
  id: string,
  setup: (tools: { room: HTMLElement; copy: Copy; say: (text: string) => void }) => void,
) {
  const room = document.querySelector<HTMLElement>(`[data-room="${id}"]`);
  const panel = room?.querySelector<HTMLElement>('[data-panel]');
  const status = room?.querySelector<HTMLElement>('[data-status]');
  if (!room || !panel || !status) return;

  setup({ room, copy: JSON.parse(room.dataset.copy ?? '{}'), say: (text) => (status.textContent = text) });
  panel.hidden = false;
}
