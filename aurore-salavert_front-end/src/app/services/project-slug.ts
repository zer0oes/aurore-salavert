// The EN URL is already in the public sitemap. Keep both historical localized
// slugs working, while using a single public canonical URL.
export function canonicalProjectSlug(slug: string): string {
  return slug === 'my-coach-in' ? 'my-coachin' : slug;
}

export function localizedProjectSlug(slug: string, locale: string): string {
  const canonical = canonicalProjectSlug(slug);
  return canonical === 'my-coachin' && locale === 'fr' ? 'my-coach-in' : canonical;
}
