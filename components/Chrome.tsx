'use client';
import Link from 'next/link';
import BookingLink from './BookingLink';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { E } from '@/lib/data';
const P = [['/', 'Home', 'Welcome to Rosty'], ['/rooms/', 'Rooms', 'Room types'], ['/restaurant/', 'Restaurant', 'Food and drinks'], ['/events/', 'Events and hall', 'Weddings, meetings and celebrations'], ['/gallery/', 'Gallery', 'Moments around the hotel'], ['/blog/', 'Blog', 'Stories and news']];
const BG: Record<string, string> = { '/rooms/': 'bed1', '/restaurant/': 'bar', '/events/': 'bar', '/gallery/': 'ext2', '/booking/': 'ext3', '/blog/': 'ext1' };
const BK = ['ext1', 'ext2', 'ext3', 'bar', 'bed1'], H = ['ext1', 'ext2', 'ext3'];
// Header logo for each page: 0 = gold, 1 = gold on burgundy, 2 = burgundy on gold
const LG = ['/img/logo.webp', '/img/logo-b1.webp', '/img/logo-b2.webp'];
const LP: Record<string, number> = { '/': 0, '/rooms/': 1, '/restaurant/': 2, '/events/': 1, '/gallery/': 0, '/blog/': 2, '/booking/': 1 };
const init = (p: string) => p === '/' ? 'hero' : BG[p] || 'ext1';
export default function Chrome() {
  const path = usePathname() || '/';
  const [cur, setCur] = useState(init(path)), [cy, setCy] = useState(0), [open, setOpen] = useState(false), [sc, setSc] = useState(false);
  useEffect(() => {
    setOpen(false); setCur(init(path)); if (path !== '/') return;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCur((e.target as HTMLElement).dataset.bg || 'hero')), { rootMargin: '-48% 0px -48% 0px' });
    document.querySelectorAll('[data-bg]').forEach(e => io.observe(e));
    const t = setInterval(() => setCy(c => (c + 1) % 3), 6000);
    return () => { io.disconnect(); clearInterval(t); };
  }, [path]);
  useEffect(() => { document.body.classList.toggle('lite', path === '/' && cur === 'hero'); }, [path, cur]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [open]);
  useEffect(() => { const f = () => setSc(scrollY > 60); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f); }, []);
  const k = cur === 'hero' ? H[cy] : cur, logo = LG[LP[path] ?? 0];
  return <>
    <div id="bgl">{BK.map(b => <div key={b} className={b === k ? 'on' : ''} style={{ backgroundImage: `url(/img/${b}.webp)` }} />)}</div>
    <header className={'t' + (sc ? ' s' : '')} id="hd"><Link href="/"><img key={logo} className="lf" src={logo} alt="Rosty Boutique Hotel" /></Link>
      <nav className="dn">{[1, 2, 3].map(i => <Link key={i} href={P[i][0]}>{P[i][1].split(' ')[0]}</Link>)}<BookingLink>Booking</BookingLink></nav>
      <button className="btn" id="mb" aria-expanded={open} aria-controls="mn" onClick={() => setOpen(true)}><svg className="i s"><use href="#mu" /></svg>Menu</button></header>
    <div id="mn" className={open ? 'on' : ''} role="dialog" aria-label="Menu"><button className="btn x" onClick={() => setOpen(false)}>Close</button>
      <nav>{P.map(p => <Link key={p[0]} href={p[0]} className={path === p[0] ? 'on' : ''} onClick={() => setOpen(false)}><b>{p[1]}</b><span>{p[2]}</span></Link>)}<BookingLink onClick={() => setOpen(false)}><b>Booking</b><span>Reserve your stay online</span></BookingLink></nav>
      <p>+250 792 400 444 &nbsp; {E}<br />KG 11 Av 119, Kimironko, Kigali</p></div>
  </>;
}
