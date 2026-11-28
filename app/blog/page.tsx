import { meta, POSTS } from '@/lib/data';
import { Img, Page, PT, Soon } from '@/components/ui';
export const metadata = meta('Blog', 'Stories and news from Rosty Boutique Hotel, Kimironko, Kigali.', '/blog/');
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export default function Blog() {
  const ps = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return <Page n="Blog" p="/blog/"><PT h="Blog" p="Stories and news from Rosty Boutique Hotel." />
    {ps.length ? ps.map(p => <article className="gp" id={slug(p.title)} key={p.title} style={{ marginBottom: 16 }}>{p.image && <div className="ph" style={{ marginBottom: 16 }}><Img k={p.image} a={p.title} /></div>}<h2>{p.title}</h2><small>{p.date}</small>{p.text.map((t, i) => <p key={i}>{t}</p>)}</article>) : <Soon />}</Page>;
}
