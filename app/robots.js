import { toAbsoluteSiteUrl } from '@/utils/siteUrl';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /login and /UniquePost stay crawlable so Google sees their noindex / 308.
      disallow: ['/admin'],
    },
    sitemap: toAbsoluteSiteUrl('/sitemap.xml'),
  };
}
