import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Allocation() {
  const [allocations, setAllocations] = useState([]);
  const [form, setForm] = useState({ assetName: '', employeeName: '', status: 'ASSIGNED', notes: '' });

  const load = async () => {
    const { data } = await api.get('/allocations');
    setAllocations(data.data || []);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/allocations', form);
    setForm({ assetName: '', employeeName: '', status: 'ASSIGNED', notes: '' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Allocation & Transfer</h1>
        <p className="mt-2 text-sm text-slate-600">Assign assets to employees and capture transfer notes.</p>
      </div>
      <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 grid gap-4 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" placeholder="Asset name" value={form.assetName} onChange={(e) => setForm({ ...form, assetName: e.target.value })} required />
        <input className="rounded-lg border px-3 py-2" placeholder="Employee name" value={form.employeeName} onChange={(e) => setForm({ ...form, employeeName: e.target.value })} required />
        <select className="rounded-lg border px-3 py-2" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="ASSIGNED">Assigned</option>
          <option value="TRANSFERRED">Transferred</option>
        </select>
        <textarea className="rounded-lg border px-3 py-2 md:col-span-2" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <div className="md:col-span-2">
          <button className="rounded-lg bg-[#2563EB] px-4 py-2 text-white">Save Allocation</button>
        </div>
      </form>
      <div className="grid gap-4 md:grid-cols-2">
        {allocations.map((allocation) => (
          <div key={allocation.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">{allocation.assetName}</h3>
            <p className="mt-2 text-sm text-slate-600">Assigned to {allocation.employeeName}</p>
            <p className="mt-1 text-sm text-slate-500">Status: {allocation.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
