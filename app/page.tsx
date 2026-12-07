import Link from 'next/link';
import BookingLink from '@/components/BookingLink';
import type { ReactNode } from 'react';
import { meta, R, TOTAL, F, D, G } from '@/lib/data';
import { Img, RoomTiles, Tiles, Contact, Soon } from '@/components/ui';
export const metadata = meta('Rosty Boutique Hotel, Kimironko, Kigali', `Boutique hotel in Kimironko, Kigali: ${TOTAL} rooms, a bar and restaurant, gardens and parking. Book your stay online.`, '/');
const S = ({ bg, h, p, to, t, children }: { bg: string; h: string; p?: string; to?: string; t: string; children: ReactNode }) => <section data-bg={bg}><div className="w"><div className="h"><h2>{h}</h2>{p && <p>{p}</p>}</div>{children}{to ? <Link className="btn gold more" href={to}>{t}</Link> : <BookingLink className="btn gold more">{t}</BookingLink>}</div></section>;
export default function Home() {
  return <div className="pg on">
    <div className="hero" data-bg="hero"><div className="w hc"><h1>Rosty<span className="sr-only"> Boutique Hotel in Kimironko, Kigali</span></h1><h2>Boutique Hotel, Kimironko, Kigali</h2><p>Golden bedrooms, quiet gardens and a lively bar, all in one compound in the heart of Kigali.</p><Link className="btn gold" href="/rooms/">Explore rooms</Link><BookingLink className="btn">Book your stay</BookingLink></div></div>
    <div className="facts"><span><b>{TOTAL}</b>rooms</span><span><b>{R.length}</b>room types</span><span><b>Bar &amp; Restaurant</b>on site</span></div>
    <section data-bg="ext3"><div className="w"><div className="gp ab"><div><div className="h" style={{ marginBottom: 16 }}><h2>A boutique stay with room to breathe</h2></div><p>Rosty Boutique Hotel sits on KG 11 Av 119 in Kimironko. Warm sandstone buildings with blue trim wrap around landscaped lawns, palm trees and a paved courtyard with space to park.</p><p>Inside, every room is dressed in white linen, golden curtains and polished tile. After a long day, the bar and restaurant are a few steps away.</p><div className="ul"><span>Landscaped gardens</span><span>Paved courtyard and parking</span><span>Bar and lounge</span><span>Balconies and large windows</span></div></div><Img k="ext3" a="Courtyard and gardens" /></div></div></section>
    <S bg="bed1" h="Rooms for every kind of stay" p="From a simple single to a deluxe queen." to="/rooms/" t="View all rooms"><RoomTiles /></S>
    <S bg="bar" h="Restaurant and bar" p="Grills, skewers and cocktails, served in a bar lit like a lantern." to="/restaurant/" t="Open the restaurant menu"><Tiles a={[F[0], F[3], D[0], D[4]]} /></S>
    <S bg="bar" h="Events and hall" p="Weddings, meetings and celebrations under a striking fabric ceiling and warm light." to="/events/" t="Plan your event"><Tiles a={[['hall1', 'The event hall'], ['ter1', 'Covered terrace at night'], ['lng', 'Lounge under the fabric ceiling']]} /></S>
    <S bg="ext2" h="Moments around the hotel" to="/gallery/" t="See the full gallery"><Tiles a={G.slice(0, 6)} /></S>
    <S bg="ext3" h="From our blog" p="Stories and news from Rosty are on the way." to="/blog/" t="Visit the blog"><Soon /></S>
    <S bg="ext1" h="Reserve your room" p="Check availability and book your stay online." t="Go to booking"><Contact /></S>
  </div>;
}
