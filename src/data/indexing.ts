/** Hosts that serve the public production site. Preview builds stay out of search. */
export function isPublicSite(site: URL): boolean {
  return ['https://kuchie.app', 'https://kuchie.kuchie-website.workers.dev'].includes(site.origin);
}
