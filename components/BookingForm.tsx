'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { bookingUrl, kigaliToday, nextBookingDate, type BookingSelection } from '@/lib/booking';
import { bookingSelection } from './BookingLink';

const guestFields = [
  { key: 'adults', label: 'Adults', min: 1, defaultValue: 2 },
  { key: 'children', label: 'Children', min: 0, defaultValue: 0 },
  { key: 'infants', label: 'Infants', min: 0, defaultValue: 0 },
] as const;

export default function BookingForm() {
  const [today, setToday] = useState('');
  const [selection, setSelection] = useState<Partial<BookingSelection>>({});
  const [guestInputs, setGuestInputs] = useState<Partial<Record<typeof guestFields[number]['key'], string>>>({});

  useEffect(() => {
    setToday(kigaliToday());
    setSelection({ ...bookingSelection });
  }, []);

  const { checkInDate, checkOutDate } = selection;
  const checkIn = checkInDate || today;
  const firstCheckOut = checkIn ? nextBookingDate(checkIn) : '';
  const checkOut = checkOutDate && checkOutDate >= firstCheckOut ? checkOutDate : firstCheckOut;

  function update(fields: Partial<BookingSelection>) {
    Object.assign(bookingSelection, fields);
    setSelection({ ...bookingSelection });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(bookingUrl(bookingSelection));
  }

  return <form className="bk" onSubmit={submit} onFocus={() => setToday(kigaliToday())}>
    <label>Check-in<input type="date" min={today} required value={checkIn} onChange={event => {
      const date = event.target.value;
      update({ checkInDate: date, checkOutDate: checkOutDate && checkOutDate > date ? checkOutDate : undefined });
    }} /></label>
    <label>Check-out<input type="date" min={firstCheckOut} required value={checkOut} onChange={event => update({ checkOutDate: event.target.value })} /></label>
    {guestFields.map(({ key, label, min, defaultValue }) => <label key={key}>{label}
      <input type="number" min={min} required
        value={guestInputs[key] ?? selection[key] ?? defaultValue} onChange={event => {
          const input = event.target;
          const { value, valueAsNumber } = input;
          setGuestInputs(values => ({ ...values, [key]: value }));
          if (input.validity.valid) update({ [key]: valueAsNumber });
        }} />
    </label>)}
    <div className="ac"><button type="submit" className="btn">Book Now</button></div>
  </form>;
}
