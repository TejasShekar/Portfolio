import { describe, expect, it } from 'vitest';
import { letter, projects } from '../data/content';
import { street } from '../data/street';
import { fill } from './rooms';

describe('fill', () => {
  it('replaces known keys and leaves unknown ones visible', () => {
    expect(fill('{name} {version} is live', { name: 'Autopay', version: 2 })).toBe('Autopay 2 is live');
    expect(fill('{nmae} is out', { name: 'Autopay' })).toBe('{nmae} is out');
    expect(fill('{constructor}', {})).toBe('{constructor}');
  });
});

describe('the street', () => {
  const { jobs, tabs, rooms, chapters, finds } = street;
  const slides = jobs.flatMap((j) => j.slides);
  const lists = new Map<string, { ids: string[] }>(Object.entries(finds));
  const drawn = new Map<string, { projectId: string }>(Object.entries(rooms));
  const projectsOn = (slide: string) => lists.get(slide)?.ids ?? (drawn.has(slide) ? [drawn.get(slide)!.projectId] : []);

  it('shows every project exactly once', () => {
    expect(slides.flatMap(projectsOn).sort()).toEqual(projects.map((p) => p.id).sort());
  });

  it('places every room, list and chapter once, each with a tab name', () => {
    const placed = [...drawn.keys(), ...lists.keys(), ...Object.keys(chapters).filter((c) => c !== 'start')];
    expect([...slides].sort()).toEqual(placed.sort());
    for (const s of slides) expect(tabs[s], s).toBeTruthy();
  });

  it('shows a project only under the company it was built for', () => {
    for (const job of jobs) {
      for (const id of job.slides.flatMap(projectsOn)) expect(projects.find((p) => p.id === id)?.org, id).toBe(job.company);
    }
  });

  it('has the same companies as the home page', () => {
    expect(jobs.map((j) => j.company)).toEqual(letter.jobs.map((j) => j.company));
  });

  it('never includes an email address or a phone number', () => {
    expect(JSON.stringify(street)).not.toMatch(/[\w.+-]+@[\w-]+\.\w+|mailto:|tel:|\+?\d[\d\s-]{8,}\d/i);
  });
});
