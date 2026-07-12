import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Booking() {
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ resourceName: '', bookedBy: '', startDate: '', endDate: '', status: 'PENDING' });

  const load = async () => {
    const { data } = await api.get('/bookings');
    setBookings(data.data || []);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/bookings', form);
    setForm({ resourceName: '', bookedBy: '', startDate: '', endDate: '', status: 'PENDING' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Resource Booking</h1>
        <p className="mt-2 text-sm text-slate-600">Book shared resources while avoiding overlaps in the simple scheduler.</p>
      </div>
      <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 grid gap-4 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" placeholder="Resource name" value={form.resourceName} onChange={(e) => setForm({ ...form, resourceName: e.target.value })} required />
        <input className="rounded-lg border px-3 py-2" placeholder="Booked by" value={form.bookedBy} onChange={(e) => setForm({ ...form, bookedBy: e.target.value })} required />
        <input type="date" className="rounded-lg border px-3 py-2" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
        <input type="date" className="rounded-lg border px-3 py-2" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
        <div className="md:col-span-2">
          <button className="rounded-lg bg-[#10B981] px-4 py-2 text-white">Create Booking</button>
        </div>
      </form>
      <div className="grid gap-4 md:grid-cols-2">
        {bookings.map((booking) => (
          <div key={booking.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">{booking.resourceName}</h3>
            <p className="mt-2 text-sm text-slate-600">Booked by {booking.bookedBy}</p>
            <p className="mt-1 text-sm text-slate-500">{booking.startDate} → {booking.endDate}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
