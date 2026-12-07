import BookingLink from '@/components/BookingLink';
import { meta, R, TOTAL } from '@/lib/data';
import { Img, Page, PT } from '@/components/ui';
export const metadata = meta('Rooms', `${R.length} room types at Rosty Boutique Hotel, Kimironko, Kigali: ${R.map(r => r.name.replace(/ Room$/, '')).join(', ')}.`, '/rooms/');
export default function Rooms() {
  return <Page n="Rooms" p="/rooms/"><PT h="Rooms" p={`${R.length} room types, ${TOTAL} rooms in all.`} />
    {R.map(r => <div className="rm" key={r.name}><div className="ph"><Img k={r.image} a={r.name} s={r.imageStyle} /></div><div><h3>{r.name}</h3><p>{r.description}</p><div className="ct">{r.rooms} rooms</div><BookingLink className="btn gold" style={{ marginTop: 14 }}>Reserve this room</BookingLink></div></div>)}</Page>;
}
