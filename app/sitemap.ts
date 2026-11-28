import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', 'rooms/', 'restaurant/', 'events/', 'gallery/', 'booking/', 'blog/'].map(p => ({ url: `${SITE}/${p}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: p ? 0.7 : 1 }));
}
