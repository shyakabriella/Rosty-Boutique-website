'use client';
import { useEffect, useState } from 'react';
import { R, wa, ml } from '@/lib/data';
import { Wa } from './ui';
export default function BookingForm() {
  const [f, s] = useState({ n: '', r: R[0][0] as string, a: '', d: '', g: '2' });
  const [t, setT] = useState('');
  useEffect(() => { setT(new Date().toISOString().slice(0, 10)); const q = new URLSearchParams(location.search).get('room'); if (q) s(x => ({ ...x, r: q })); }, []);
  const c = (k: keyof typeof f) => ({ value: f[k], onChange: (e: { target: { value: string } }) => s(x => ({ ...x, [k]: e.target.value })) });
  const m = `Hello Rosty Boutique Hotel, I would like to book.\nName: ${f.n}\nRoom: ${f.r}\nCheck-in: ${f.a}\nCheck-out: ${f.d}\nGuests: ${f.g}`;
  return <div className="bk">
    <label>Your name<input placeholder="Full name" {...c('n')} /></label>
    <label>Room type<select {...c('r')}>{R.map(r => <option key={r[0]} value={r[0]}>{r[0]} (RWF {r[2]})</option>)}</select></label>
    <label>Check-in<input type="date" min={t} {...c('a')} /></label>
    <label>Check-out<input type="date" min={f.a || t} {...c('d')} /></label>
    <label className="f">Guests<input type="number" min="1" {...c('g')} /></label>
    <div className="ac"><a className="btn wa" target="_blank" rel="noopener" href={wa(m)}><Wa />Send on WhatsApp</a><a className="btn" href={ml('Booking request, Rosty Boutique Hotel', m)}><svg className="i s"><use href="#ml" /></svg>Send by email</a></div>
  </div>;
}
