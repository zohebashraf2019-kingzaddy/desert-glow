import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/business';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/services', '/book', '/gallery', '/about', '/care', '/contact'].map((p) => ({ url: siteUrl + p }));
}
