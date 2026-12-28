import { describe, expect, it } from 'vitest';
import { underSurface, projects, experience, resume } from '../data/content';
import { fill, publishable } from './rooms';

describe('fill', () => {
  it('replaces known keys and leaves unknown ones visible', () => {
    expect(fill('{name} {version} is live', { name: 'Autopay', version: 2 })).toBe('Autopay 2 is live');
    expect(fill('{nmae} is out', { name: 'Autopay' })).toBe('{nmae} is out');
    expect(fill('{constructor}', {})).toBe('{constructor}');
  });
});

describe('publishable', () => {
  const real = { company: 'c', quote: 'q', full: ['q'], from: 'f' };
  const dummy = { ...real, placeholder: true };
  it('keeps placeholder recommendations out of a production build', () => {
    expect(publishable([real, dummy], false)).toEqual([real]);
    expect(publishable([real, dummy], true)).toEqual([real, dummy]);
  });
});

describe('rooms', () => {
  it('show every project exactly once, as a room or a find', () => {
    const rooms = Object.values(underSurface.rooms).flatMap((r) => ('alsoId' in r ? [r.projectId, r.alsoId] : [r.projectId]));
    expect([...rooms, ...underSurface.finds.ids].sort()).toEqual(projects.map((p) => p.id).sort());
  });
});

describe('recommendations', () => {
  it('only quote what the person wrote', () => {
    for (const n of underSurface.notes.items) {
      for (const part of n.quote.split(' … ')) expect(n.full.join(' '), n.quote).toContain(part);
    }
  });
});

describe('resume', () => {
  it('has points for every job, and for nothing else', () => {
    expect(Object.keys(resume.points).sort()).toEqual(experience.map((e) => e.company).sort());
    for (const [company, points] of Object.entries(resume.points)) expect(points.length, company).toBeGreaterThan(0);
  });
});

describe('jobs', () => {
  const { jobs, tabs, rooms, chapters, finds, notes } = underSurface;
  const slides = jobs.flatMap((j) => j.slides);
  const projectsOn = (slide: string) => {
    if (slide === 'finds') return finds.ids;
    const room = new Map<string, { projectId: string; alsoId?: string }>(Object.entries(rooms)).get(slide);
    return room ? [room.projectId, ...(room.alsoId ? [room.alsoId] : [])] : [];
  };

  it('place every room and chapter once, each with a tab name', () => {
    const placed = [...Object.keys(rooms), ...Object.keys(chapters).filter((c) => c !== 'start'), 'finds'];
    expect([...slides].sort()).toEqual(placed.sort());
    for (const s of slides) expect(tabs[s], s).toBeTruthy();
  });

  it('show a project only under the company it was built for', () => {
    for (const job of jobs) {
      for (const id of job.slides.flatMap(projectsOn)) {
        expect(projects.find((p) => p.id === id)?.org, id).toBe(job.company);
      }
    }
  });

  it('match a work experience entry, and so does every recommendation', () => {
    const companies = experience.map((e) => e.company);
    // the first freelance years are told in the opening chapter
    expect([...jobs.map((j) => j.company), 'Freelance'].sort()).toEqual([...companies].sort());
    for (const n of notes.items) expect(companies).toContain(n.company);
  });
});
