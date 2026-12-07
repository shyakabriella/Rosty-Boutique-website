import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import Chrome from '@/components/Chrome';
import BookingLink from '@/components/BookingLink';
import Sprite from '@/components/Sprite';
import { SITE, NAME, N, E, MAP, TOTAL } from '@/lib/data';
export const metadata: Metadata = { metadataBase: new URL(SITE), title: { default: `${NAME}, Kimironko, Kigali`, template: `%s | ${NAME}` }, description: `Boutique hotel in Kimironko, Kigali with ${TOTAL} rooms, a bar and restaurant, gardens and parking.` };
const ld = { '@context': 'https://schema.org', '@type': 'Hotel', name: NAME, url: SITE + '/', image: SITE + '/og.jpg', logo: SITE + '/logo.png', telephone: '+' + N, email: E, numberOfRooms: TOTAL, hasMap: MAP, description: `Boutique hotel in Kimironko, Kigali with ${TOTAL} rooms, a bar and restaurant, an event hall for weddings and meetings, landscaped gardens and parking.`, address: { '@type': 'PostalAddress', streetAddress: 'KG 11 Av 119', addressLocality: 'Kimironko, Kigali', addressCountry: 'RW' }, amenityFeature: ['Bar', 'Restaurant', 'Parking', 'Garden', 'Event hall'].map(name => ({ '@type': 'LocationFeatureSpecification', name, value: true })) };
const L = [['/rooms/', 'Rooms'], ['/restaurant/', 'Restaurant'], ['/events/', 'Events and hall'], ['/gallery/', 'Gallery'], ['/blog/', 'Blog']];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500&display=swap" /></head>
    <body><Sprite /><Chrome /><main>{children}</main>
      <footer><img src="/img/logo.webp" alt="Rosty Boutique Hotel" className="mx-auto mb-3 h-14 w-auto" /><nav className="flex flex-wrap justify-center gap-x-5 gap-y-1 mb-3">{L.map(l => <Link key={l[0]} href={l[0]}>{l[1]}</Link>)}<BookingLink>Booking</BookingLink><Link href="/booking/">Contact</Link></nav>© 2026 Rosty Boutique Hotel, KG 11 Av 119, Kimironko, Kigali, Rwanda</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /></body></html>;
}
