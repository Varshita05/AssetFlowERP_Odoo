import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Maintenance() {
  const [maintenance, setMaintenance] = useState([]);
  const [form, setForm] = useState({ assetName: '', issue: '', priority: 'MEDIUM', status: 'OPEN' });

  const load = async () => {
    const { data } = await api.get('/maintenance');
    setMaintenance(data.data || []);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/maintenance', form);
    setForm({ assetName: '', issue: '', priority: 'MEDIUM', status: 'OPEN' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Maintenance Workflow</h1>
        <p className="mt-2 text-sm text-slate-600">Track repair requests and service status.</p>
      </div>
      <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 grid gap-4 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" placeholder="Asset name" value={form.assetName} onChange={(e) => setForm({ ...form, assetName: e.target.value })} required />
        <select className="rounded-lg border px-3 py-2" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <textarea className="rounded-lg border px-3 py-2 md:col-span-2" placeholder="Issue description" value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })} />
        <div className="md:col-span-2">
          <button className="rounded-lg bg-[#EF4444] px-4 py-2 text-white">Create Maintenance Ticket</button>
        </div>
      </form>
      <div className="grid gap-4 md:grid-cols-2">
        {maintenance.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">{item.assetName}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.issue}</p>
            <p className="mt-1 text-sm text-slate-500">Priority: {item.priority} • Status: {item.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
