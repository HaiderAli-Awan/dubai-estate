import type { MetadataRoute } from 'next';
import { cms } from '@/lib/cms';
import { site } from '@/lib/utils';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, '');
  const staticRoutes = ['', '/properties', '/buy', '/rent', '/partnership', '/about', '/contact'];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));

  const slugs = await cms.getAllSlugs();
  const propertyEntries: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${base}/properties/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticEntries, ...propertyEntries];
}
