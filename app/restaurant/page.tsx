import { meta, F, D } from '@/lib/data';
import { Page, PT, Tiles } from '@/components/ui';
export const metadata = meta('Restaurant and bar', 'Grills, skewers, cocktails and drinks at the bar and restaurant of Rosty Boutique Hotel in Kimironko, Kigali.', '/restaurant/');
export default function Restaurant() {
  return <Page n="Restaurant and bar" p="/restaurant/"><PT h="Restaurant and bar" p="Ask reception for today’s menu and prices. Meals and drinks can be enjoyed in the bar or the garden." /><h2 className="sub">From the kitchen</h2><Tiles a={F} /><h2 className="sub">From the bar</h2><Tiles a={D} /></Page>;
}
