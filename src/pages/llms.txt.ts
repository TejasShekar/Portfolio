import type { APIRoute } from 'astro';
import { profile, experience, education, stack, resume } from '../data/content';

// The résumé at /resume, for language models.
export const GET: APIRoute = ({ site }) => {
  const lines = [
    `# ${profile.fullName}`,
    `> ${profile.role} · ${profile.years}+ years of experience · ${profile.location} (${profile.timezone})`,
    '',
    resume.summary,
    '',
    '## Links',
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Site: ${site?.toString() ?? 'https://tejasshekar.vercel.app/'}`,
    '',
    '## Experience',
    ...experience.flatMap((r) => [`### ${r.title}, ${r.company}${r.owner ? `, ${r.owner}` : ''} (${r.period})`, ...resume.points[r.company].map((p) => `- ${p}`), '']),
    '## Skills',
    ...Object.entries(stack).map(([label, items]) => `- ${label}: ${items.join(', ')}`),
    '',
    '## Education',
    `${education.degree}, ${education.school}, ${education.location}, ${education.year}. ${education.detail}`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
