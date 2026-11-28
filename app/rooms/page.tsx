import Link from 'next/link';
import { meta, R, TOTAL } from '@/lib/data';
import { Img, Page, PT } from '@/components/ui';
export const metadata = meta('Rooms and prices', `${R.length} room types at Rosty Boutique Hotel, Kimironko, Kigali: ${R.map(r => r[0].replace(/ Room$/, '')).join(', ')}. Prices per night in RWF.`, '/rooms/');
export default function Rooms() {
  return <Page n="Rooms" p="/rooms/"><PT h="Rooms" p={`${R.length} room types, ${TOTAL} rooms in all. Prices are per night.`} />
    {R.map(r => <div className="rm" key={r[0]}><div className="ph"><Img k={r[3]} a={r[0]} s={r[4]} /></div><div><h3>{r[0]}</h3><p>{r[5]}</p><div className="ct">{r[1]} rooms available</div><div className="pr">RWF {r[2]}<small>per night</small></div><Link className="btn gold" style={{ marginTop: 14 }} href={`/booking/?room=${encodeURIComponent(r[0])}`}>Reserve this room</Link></div></div>)}</Page>;
}
