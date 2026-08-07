import { describe, expect, it } from 'vitest';
import { serialise, type ShellSnapshot } from './shellData';

const snapshot: ShellSnapshot = {
  totals: { contributions: 2689, active_days: 393, longest_streak: 9, best_day: { date: '2026-03-13', count: 37 } },
  byYear: { '2026': { contributions: 1303, active_days: 132 } },
  capturedOn: '2026-08-06',
  grid: [[0, 1, 2, 3, 4, 0, 0]],
};

describe('serialise', () => {
  it('round-trips the snapshot unchanged', () => {
    expect(JSON.parse(serialise(snapshot))).toEqual(snapshot);
  });

  /*
   * The reason this function exists rather than a bare JSON.stringify. The payload is written
   * into a <script> element, and a literal `</script>` anywhere inside it terminates that
   * element early — everything after it lands in the document as markup. Today's data is all
   * numbers and ISO dates so it cannot happen; this test is what keeps that from being load
   * bearing when someone later adds a string field.
   */
  it('cannot terminate the host <script> element', () => {
    const hostile = {
      ...snapshot,
      capturedOn: '</script><img src=x onerror=alert(1)>',
    };
    const out = serialise(hostile);
    expect(out).not.toMatch(/<\/script/i);
    expect(out).not.toContain('<');
    // and it must still be the same string once parsed — escaping, not stripping
    expect(JSON.parse(out).capturedOn).toBe('</script><img src=x onerror=alert(1)>');
  });

  it('escapes every < , not just the first', () => {
    const out = serialise({ ...snapshot, capturedOn: '<<<' });
    expect(out).not.toContain('<');
    expect(JSON.parse(out).capturedOn).toBe('<<<');
  });
});
