import { describe, expect, it } from 'vitest';
import * as content from '../data/content';
import { publishable } from './notes';

const { letter, projects, experience, resume } = content;

describe('publishable', () => {
  const real = { company: 'c', quote: 'q', full: ['q'], from: 'f' };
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
