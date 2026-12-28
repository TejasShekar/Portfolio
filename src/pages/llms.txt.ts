import type { APIRoute } from 'astro';
import { publishable } from '../lib/rooms';
import { profile, projects, experience, education, stack, underSurface } from '../data/content';

// Content strings carry source-formatting line breaks and indentation;
// collapse them so each entry is one deterministic line.
const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

export const GET: APIRoute = ({ site }) => {
  const lines: string[] = [];

  lines.push(`# ${profile.fullName}`);
  lines.push(`> ${profile.role} · ${profile.years}+ years · ${profile.location} (${profile.timezone})`);
  lines.push('');
  lines.push(profile.bio.map(oneLine).join(' '));
  lines.push('');

  lines.push('## Links');
  lines.push(`- GitHub: ${profile.github}`);
  lines.push(`- LinkedIn: ${profile.linkedin}`);
  lines.push(`- Site: ${site?.toString() ?? 'https://tejasshekar.vercel.app/'}`);
  lines.push('');

  lines.push('## How I got here');
  for (const c of Object.values(underSurface.chapters)) {
    lines.push(`### ${c.title} (${c.where})`);
    lines.push(c.text.join(' '));
    lines.push('');
  }

  lines.push('## Projects');
  for (const p of projects) {
    lines.push(`### ${p.title} (${p.period})`);
    lines.push(`${p.org} · ${p.domain}`);
    lines.push(oneLine(p.summary));
    for (const m of p.metrics) lines.push(`- ${m.label}: ${m.value}`);
    lines.push('');
  }

  lines.push('## Experience');
  for (const r of experience) {
    lines.push(`### ${r.company}, ${r.title} (${r.period})`);
    lines.push(oneLine(r.note));
    lines.push('');
  }

  lines.push('## Recommendations');
  for (const n of publishable(underSurface.notes.items, import.meta.env.DEV)) {
    lines.push(`### ${n.from}, ${n.relation}`);
    lines.push(n.full.join(' '));
    lines.push('');
  }

  lines.push('## Skills');
  for (const [label, items] of Object.entries(stack)) {
    lines.push(`- ${label}: ${items.join(', ')}`);
  }
  lines.push('');

  lines.push('## Education');
  lines.push(education.school);
  lines.push(`${education.degree} · ${education.detail} · ${education.year} · ${education.location}`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
