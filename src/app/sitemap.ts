import type { MetadataRoute } from 'next';
import { COMPANIONS } from '@/lib/companions';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mayajaalmei.com';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/chat`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/swipe`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/decoder`, lastModified: new Date(), priority: 0.8 },
  ];

  const characterRoutes: MetadataRoute.Sitemap = COMPANIONS.map((c) => ({
    url: `${baseUrl}/character/${c.id}`,
    lastModified: new Date(),
    priority: 0.8,
  }));

  return [...staticRoutes, ...characterRoutes];
}
