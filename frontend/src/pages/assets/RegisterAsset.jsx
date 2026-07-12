import { useState } from 'react';
import api from '../../services/api';

export default function RegisterAsset() {
  const [form, setForm] = useState({ name: '', category: '', serialNumber: '', status: 'AVAILABLE', assignedTo: '', location: '', purchaseDate: '', description: '' });

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/assets', form);
    setForm({ name: '', category: '', serialNumber: '', status: 'AVAILABLE', assignedTo: '', location: '', purchaseDate: '', description: '' });
    alert('Asset registered');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Register Asset</h1>
        <p className="mt-2 text-sm text-slate-600">Capture new assets for tracking and allocation workflows.</p>
      </div>
      <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 grid gap-4 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" placeholder="Asset name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="rounded-lg border px-3 py-2" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="rounded-lg border px-3 py-2" placeholder="Serial number" value={form.serialNumber} onChange={(e) => setForm({ ...form, serialNumber: e.target.value })} />
        <select className="rounded-lg border px-3 py-2" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="AVAILABLE">Available</option>
          <option value="ASSIGNED">Assigned</option>
          <option value="MAINTENANCE">Maintenance</option>
        </select>
        <input className="rounded-lg border px-3 py-2" placeholder="Assigned to" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} />
        <input className="rounded-lg border px-3 py-2" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input type="date" className="rounded-lg border px-3 py-2" value={form.purchaseDate} onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })} />
        <textarea className="rounded-lg border px-3 py-2 md:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="md:col-span-2">
          <button className="rounded-lg bg-[#2563EB] px-4 py-2 text-white">Register Asset</button>
        </div>
      </form>
    </div>
  );
}
