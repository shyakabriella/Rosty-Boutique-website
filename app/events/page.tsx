import { meta, wa, ml, TOTAL } from '@/lib/data';
import { Page, PT, Tiles, Wa } from '@/components/ui';
export const metadata = meta('Event hall for weddings and meetings', 'Event hall at Rosty Boutique Hotel, Kimironko, Kigali, for weddings, receptions, meetings and parties, with a bar, restaurant, rooms and parking.', '/events/');
const m = 'Hello Rosty Boutique Hotel, I would like to ask about hosting an event in your hall.\nEvent type: \nDate: \nNumber of guests: ';
export default function Events() {
  return <Page n="Events and hall" p="/events/"><PT h="Events and hall" p="A hall made for the moments people remember: weddings, receptions, meetings and celebrations." />
    <Tiles a={[['hall1', 'The event hall'], ['hall2', 'Hall entrance'], ['ter1', 'Covered terrace at night'], ['lng', 'Lounge under the fabric ceiling']]} />
    <div className="gp" style={{ marginTop: 18 }}>
      <div className="h" style={{ marginBottom: 16 }}><h2>Make it unforgettable</h2></div>
      <p>Our hall in the heart of Kimironko pairs a striking fabric ceiling and warm lighting with comfortable seating, so every wedding, reception, meeting or celebration feels special from the first guest to the last.</p>
      <p>Everything is in one place. The bar, the restaurant and {TOTAL} rooms share the same compound, so your guests can celebrate, dine and stay without going anywhere else, with parking on site.</p>
      <div className="ul"><span>Weddings and receptions</span><span>Business meetings and workshops</span><span>Birthdays and private parties</span><span>Launches and celebrations</span></div>
      <p style={{ marginTop: 18 }}>Tell us the type of event, the date and the number of guests, and we will reply with availability and options.</p>
      <div className="ac"><a className="btn wa" target="_blank" rel="noopener" href={wa(m)}><Wa />Ask on WhatsApp</a><a className="btn" href={ml('Event enquiry, Rosty Boutique Hotel', m)}><svg className="i s"><use href="#ml" /></svg>Send by email</a></div>
    </div>
  </Page>;
}
