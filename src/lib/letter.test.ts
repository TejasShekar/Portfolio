import { describe, expect, it } from 'vitest';
import * as content from '../data/content';
import { publishable } from './notes';
import { day, night } from './themes';

const { letter, projects, experience, resume } = content;

describe('publishable', () => {
  const real = { company: 'c', quote: 'q', full: ['q'], role: 'r' };
  const dummy = { ...real, placeholder: true };
  it('keeps placeholder recommendations out of a production build', () => {
    expect(publishable([real, dummy], false)).toEqual([real]);
    expect(publishable([real, dummy], true)).toEqual([real, dummy]);
  });
});

describe('recommendations', () => {
  it('only quote what the person wrote', () => {
    for (const n of letter.notes.items) {
      for (const part of n.quote.split(' … ')) expect(n.full.join(' '), n.quote).toContain(part);
    }
  });
});

describe('contact', () => {
  it('never includes an email address or a phone number', () => {
    const all = JSON.stringify(content);
    expect(all).not.toMatch(/[\w.+-]+@[\w-]+\.\w+|mailto:|tel:/i);
    expect(all).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
  });
});

describe('resume', () => {
  it('has points for every job, and for nothing else', () => {
    expect(Object.keys(resume.points).sort()).toEqual(experience.map((e) => e.company).sort());
    for (const [company, points] of Object.entries(resume.points)) expect(points.length, company).toBeGreaterThan(0);
  });
});

describe('jobs', () => {
  const cards = letter.jobs.flatMap((j) => j.cards.map((c) => ({ ...c, company: j.company })));

  it('show every project exactly once, under the company it was built for', () => {
    const shown = cards.filter((c) => projects.some((p) => p.id === c.id));
    expect(shown.map((c) => c.id).sort()).toEqual(projects.map((p) => p.id).sort());
    for (const c of shown) expect(projects.find((p) => p.id === c.id)!.org, c.id).toBe(c.company);
  });

  it('fit on a card: a short title and a short subtitle', () => {
    for (const c of cards) {
      expect(c.title.length, c.title).toBeLessThanOrEqual(45);
      expect(c.subtitle.length, c.subtitle).toBeLessThanOrEqual(110);
    }
  });

  it('match a work experience entry, and so does every recommendation', () => {
    const companies = experience.map((e) => e.company);
    // the first freelance years are told in the opening chapter
    expect([...letter.jobs.map((j) => j.company), 'Freelance'].sort()).toEqual([...companies].sort());
    for (const n of letter.notes.items) expect(letter.jobs.map((j) => j.company)).toContain(n.company);
  });
});

describe('years of experience', () => {
  it('is the sum of the periods, in full years', () => {
    const month = (s: string) => new Date(`1 ${s} UTC`).getUTCFullYear() * 12 + new Date(`1 ${s} UTC`).getUTCMonth();
    const months = experience.map((e) => e.period.split(' – ').map(month)).reduce((sum, [from, to]) => sum + to - from + 1, 0);
    expect(Math.floor(months / 12)).toBe(content.profile.years);
  });
});

describe('colours', () => {
  const light = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => {
    const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  it.each([['light', day], ['dark', night]])('keep text readable at every time of day: %s', (_, theme) => {
    const hex = (name: string) => theme[`--${name}`].match(/#[0-9a-f]{6}/g)!;
    const [skies, papers] = [['sky-1', 'sky-2', 'sky-3'].flatMap(hex), ['card', 'note'].flatMap(hex)];
    expect(skies).toHaveLength(9);
    for (const behind of skies) for (const text of ['ink', 'soft']) expect(contrast(hex(text)[0], behind), `${text} on ${behind}`).toBeGreaterThanOrEqual(4.5);
    for (const behind of papers) for (const text of ['ink', 'accent']) expect(contrast(hex(text)[0], behind), `${text} on ${behind}`).toBeGreaterThanOrEqual(4.5);
  });

  it.each([['light', day], ['dark', night]])('keep text readable in front of the sun and the moon: %s', (_, theme) => {
    const hex = (name: string) => theme[`--${name}`].match(/#[0-9a-f]{6}/g)!;
    const mix = (sky: string, share: number) => '#' + [1, 3, 5].map((i) => {
      const [from, to] = [sky, hex('orb')[0]].map((c) => parseInt(c.slice(i, i + 2), 16));
      return Math.round(from + (to - from) * share).toString(16).padStart(2, '0');
    }).join('');
    // the parts of the sky it crosses: high up for most of the story, down to the middle of the evening sky
    const passes = [[hex('sky-1')[0], 'veil'], [hex('sky-2')[0], 'veil'], [hex('sky-2')[1], 'veil'], [hex('sky-3')[0], 'veil-late'], [hex('sky-3')[1], 'veil-late']];
    for (const [sky, veil] of passes) for (const text of ['ink', 'soft']) {
      expect(contrast(hex(text)[0], mix(sky, Number(theme[`--${veil}`]))), `${text} on ${sky}, ${veil}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each([['light', day], ['dark', night]])('keep the line under links visible where they stand: %s', (_, theme) => {
    const hex = (name: string) => theme[`--${name}`].match(/#[0-9a-f]{6}/g)!;
    // 3:1, the minimum for a sign that is not text: on the morning sky, low in the evening sky, and the round button on a card
    for (const behind of [...hex('sky-1'), ...hex('sky-3').slice(1), ...hex('card')]) expect(contrast(hex('link')[0], behind), behind).toBeGreaterThanOrEqual(3);
  });

  it('are the same set in both themes', () => {
    expect(Object.keys(night)).toEqual(Object.keys(day));
  });
});
