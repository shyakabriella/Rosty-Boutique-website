import type { Metadata } from 'next';
import rooms from '@/content/rooms.json';
import rest from '@/content/restaurant.json';
import gal from '@/content/gallery.json';
import posts from '@/content/posts.json';
// Content lives in /content (plain JSON). See README.
export const R = rooms;
export const F: any[][] = rest.food.map(x => [x.image, x.title]);
export const D: any[][] = rest.drinks.map(x => [x.image, x.title]);
export const G: any[][] = gal.map(x => [x.image, x.caption]);
export const POSTS: { title: string; date: string; image?: string; text: string[] }[] = posts as any;
export const TOTAL = R.reduce((n, r) => n + r.rooms, 0);
// Final domain: set NEXT_PUBLIC_SITE_URL at build time (see README)
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com').replace(/\/$/, '');
export const NAME = 'Rosty Boutique Hotel', N = '250792400444', E = 'rostyboutiquehotel@gmail.com';
export const MAP = 'https://maps.app.goo.gl/an6SBQqijeHvWw2B7?g_st=aw';
export const wa = (t: string) => `https://wa.me/${N}?text=${encodeURIComponent(t)}`;
export const ml = (s: string, b: string) => `mailto:${E}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
export const meta = (title: string, description: string, path: string): Metadata => ({
  title: path === '/' ? { absolute: title } : title, description, alternates: { canonical: path },
  openGraph: { title: path === '/' ? title : `${title} | ${NAME}`, description, url: path, siteName: NAME, type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
});
