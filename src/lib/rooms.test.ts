import { describe, expect, it } from 'vitest';
import { underSurface, projects } from '../data/content';
import { fill, publishable } from './rooms';

describe('fill', () => {
  it('replaces known keys and leaves unknown ones visible', () => {
    expect(fill('{name} {version} is live', { name: 'Autopay', version: 2 })).toBe('Autopay 2 is live');
    expect(fill('{nmae} is out', { name: 'Autopay' })).toBe('{nmae} is out');
    expect(fill('{constructor}', {})).toBe('{constructor}');
  });
});

describe('publishable', () => {
  const real = { quote: 'q', name: 'n', role: 'r' };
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
