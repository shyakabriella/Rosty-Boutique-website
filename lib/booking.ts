export const DIRECT_BOOKING_URL = 'https://direct-book.com/properties/rostyboutiquehotel';

const kigaliDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Kigali',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export type BookingSelection = {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  infants: number;
};

export function nextBookingDate(date: string) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

export function kigaliToday(now = new Date()) {
  const parts = kigaliDate.formatToParts(now);
  return ['year', 'month', 'day'].map(type => parts.find(part => part.type === type)?.value).join('-');
}

export function bookingUrl(selection: Partial<BookingSelection> = {}, now = new Date()) {
  const today = kigaliToday(now);
  const checkInDate = selection.checkInDate && selection.checkInDate >= today ? selection.checkInDate : today;
  const checkOutDate = selection.checkOutDate && selection.checkOutDate > checkInDate
    ? selection.checkOutDate
    : nextBookingDate(checkInDate);
  const params = new URLSearchParams({
    locale: 'en',
    'items[0][adults]': String(selection.adults ?? 2),
    'items[0][children]': String(selection.children ?? 0),
    'items[0][infants]': String(selection.infants ?? 0),
    currency: 'USD',
    checkInDate,
    checkOutDate,
    trackPage: 'yes',
  });
  return DIRECT_BOOKING_URL + '?' + params;
}
