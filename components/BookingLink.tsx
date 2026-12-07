'use client';

import { useEffect, useState, type ComponentProps } from 'react';
import { bookingUrl, DIRECT_BOOKING_URL, type BookingSelection } from '@/lib/booking';

// Share the form selection across client-side navigation within this visit.
export const bookingSelection: Partial<BookingSelection> = {};

export default function BookingLink({ onClick, ...props }: Omit<ComponentProps<'a'>, 'href' | 'target'>) {
  const [href, setHref] = useState(DIRECT_BOOKING_URL);
  useEffect(() => setHref(bookingUrl(bookingSelection)), []);

  return <a {...props} href={href} onClick={event => {
    event.currentTarget.href = bookingUrl(bookingSelection);
    onClick?.(event);
  }} />;
}
