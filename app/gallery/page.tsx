import { meta, G } from '@/lib/data';
import { Img, Page, PT } from '@/components/ui';
export const metadata = meta('Gallery', 'Photos of the gardens, rooms and bar at Rosty Boutique Hotel, Kimironko, Kigali.', '/gallery/');
export default function Gallery() {
  return <Page n="Gallery" p="/gallery/"><PT h="Gallery" p="A look at the gardens, the rooms and the bar." /><div className="gl">{G.map(x => <figure key={x[0]}><Img k={x[0]} a={x[1]} /><figcaption>{x[1]}</figcaption></figure>)}</div></Page>;
}
