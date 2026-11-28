import { meta } from '@/lib/data';
import { Contact, Page, PT } from '@/components/ui';
import BookingForm from '@/components/BookingForm';
export const metadata = meta('Booking and contact', 'Book a room at Rosty Boutique Hotel by WhatsApp, email or phone. KG 11 Av 119, Kimironko, Kigali.', '/booking/');
export default function Booking() {
  return <Page n="Booking and contact" p="/booking/"><PT h="Booking and contact" p="Send your request by WhatsApp or email, or call reception directly." /><div className="bg2"><BookingForm /><Contact /></div></Page>;
}
