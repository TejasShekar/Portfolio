import { describe, expect, it } from 'vitest';
import { underSurface, projects } from '../data/content';
import { fill } from './rooms';

describe('fill', () => {
  it('replaces known keys and leaves unknown ones visible', () => {
    expect(fill('{name} {version} is live', { name: 'Autopay', version: 2 })).toBe('Autopay 2 is live');
    expect(fill('{nmae} is out', { name: 'Autopay' })).toBe('{nmae} is out');
    expect(fill('{constructor}', {})).toBe('{constructor}');
  });
});

describe('rooms', () => {
  it('each point at a project that exists', () => {
    const ids = projects.map((p) => p.id);
    for (const room of Object.values(underSurface.rooms)) expect(ids).toContain(room.projectId);
  });
});
