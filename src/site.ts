export const SITE = {
  title: 'still up?',
  author: 'Juno',
  tagline: 'Notes on design, made after midnight, for no one in particular.',
  description:
    'A small blog about designing things for fun — type, color, side projects, and whatever else comes up when it is too late to be productive.',
  email: 'hello@example.com',
  links: [
    { label: 'rss', href: 'rss.xml' },
    { label: 'github', href: 'https://github.com/' },
  ],
};

/** Prefix a site-relative path with the configured base (needed on GitHub Pages project sites). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function readingMinutes(body = ''): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
