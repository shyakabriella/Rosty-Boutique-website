import { meta } from '@/lib/data';
import { Contact, Page, PT } from '@/components/ui';
import BookingForm from '@/components/BookingForm';
export const metadata = meta('Booking and contact', 'Choose your dates and guests to book a room at Rosty Boutique Hotel. KG 11 Av 119, Kimironko, Kigali.', '/booking/');
export default function Booking() {
  return <Page n="Booking and contact" p="/booking/"><PT h="Booking and contact" p="Choose your dates and guests to check availability and book online." /><div className="bg2"><BookingForm /><Contact /></div></Page>;
}
