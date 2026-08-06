// PROTOTYPE ONLY — delete once the A/B test settles on one design.
import { useEffect } from 'react';

type Props = {
  variants: { key: string; name: string; shipping?: boolean }[];
  current: string;
};

export default function PrototypeSwitcher({ variants, current }: Props) {
  const i = Math.max(0, variants.findIndex((v) => v.key === current));

  const go = (delta: number) => {
    const next = variants[(i + delta + variants.length) % variants.length];
    // Full navigation, deliberately: it replays each variant's intro animation,
    // which is half of what we're evaluating.
    window.location.href = `/prototype/${next.key}`;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      if (el && (/^(INPUT|TEXTAREA)$/.test(el.tagName) || el.isContentEditable)) return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const active = variants[i];

  return (
    <div style={bar}>
      <button onClick={() => go(-1)} style={btn} aria-label="Previous variant">←</button>
      <span style={{ padding: '0 12px', whiteSpace: 'nowrap', letterSpacing: '.04em' }}>
        <strong style={{ color: active.shipping ? '#4ade80' : '#7dd3fc' }}>
          {active.key.toUpperCase()}
        </strong>
        <span style={{ opacity: 0.5 }}> · </span>
        {active.name}
        {active.shipping && <span style={ship}>shipping</span>}
        <span style={{ opacity: 0.35 }}> ({i + 1}/{variants.length})</span>
      </span>
      <button onClick={() => go(1)} style={btn} aria-label="Next variant">→</button>
    </div>
  );
}

const bar: React.CSSProperties = {
  position: 'fixed',
  bottom: 20,
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 99999,
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  padding: 4,
  borderRadius: 999,
  background: '#0b0b0c',
  border: '1px solid #2e2e33',
  boxShadow: '0 8px 30px rgba(0,0,0,.45)',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 12,
  color: '#fff',
  userSelect: 'none',
};

const btn: React.CSSProperties = {
  width: 30,
  height: 30,
  borderRadius: 999,
  border: 'none',
  background: '#232329',
  color: '#fff',
  cursor: 'pointer',
  fontSize: 14,
  lineHeight: 1,
};

const ship: React.CSSProperties = {
  marginLeft: 8,
  fontSize: 10,
  letterSpacing: '.1em',
  textTransform: 'uppercase',
  color: '#4ade80',
  border: '1px solid #24603c',
  borderRadius: 3,
  padding: '1px 5px',
};
