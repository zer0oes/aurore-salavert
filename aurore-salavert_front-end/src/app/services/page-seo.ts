import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://www.aurore-salavert.fr';

export const HOME_SEO = {
  fr: {
    title: 'Aurore Salavert | Graphiste & UX/UI Designer à Paris',
    description: 'Graphiste et UX/UI designer à Paris, je crée des identités visuelles et des interfaces intuitives. Plus de 10 ans d’expérience et une expertise front-end.'
  },
  en: {
    title: 'Aurore Salavert | Graphic & UX/UI Designer in Paris',
    description: 'I’m a Paris-based graphic and UX/UI designer. I create visual identities and intuitive interfaces, with 10+ years of experience and front-end expertise.'
  }
};

export function plainSummary(markdown: string, fallback: string): string {
  const clean = (markdown || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean || clean === 'No Description') return fallback;
  if (clean.length <= 165) return clean;
  const cutoff = clean.slice(0, 164);
  return cutoff.slice(0, Math.max(cutoff.lastIndexOf(' '), 1)) + '…';
}

export function updatePageSeo(titleService: Title, meta: Meta, title: string, description: string, path: string, locale: string): void {
  titleService.setTitle(title);
  meta.updateTag({ name: 'description', content: description });
  meta.removeTag('name="keywords"');
  meta.removeTag('property="og:image"');
  meta.removeTag('name="twitter:image"');
  meta.updateTag({ property: 'og:site_name', content: 'Aurore Salavert' });
  meta.updateTag({ property: 'og:type', content: 'website' });
  meta.updateTag({ property: 'og:title', content: title });
  meta.updateTag({ property: 'og:description', content: description });
  meta.updateTag({ property: 'og:url', content: SITE_URL + path });
  meta.updateTag({ property: 'og:locale', content: locale === 'fr' ? 'fr_FR' : 'en_GB' });
  meta.updateTag({ name: 'twitter:card', content: 'summary' });
  meta.updateTag({ name: 'twitter:title', content: title });
  meta.updateTag({ name: 'twitter:description', content: description });
}