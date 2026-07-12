import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', department: '', role: '' });

  const loadEmployees = async () => {
    const { data } = await api.get('/employees');
    setEmployees(data.data || []);
  };

  useEffect(() => { loadEmployees(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/employees', form);
    setForm({ name: '', email: '', department: '', role: '' });
    loadEmployees();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Employees</h1>
        <p className="mt-2 text-sm text-slate-600">Maintain employee profiles and ownership details.</p>
      </div>
      <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 grid gap-4 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="rounded-lg border px-3 py-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="rounded-lg border px-3 py-2" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        <input className="rounded-lg border px-3 py-2" placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        <div className="md:col-span-2">
          <button className="rounded-lg bg-[#F59E0B] px-4 py-2 text-white">Save Employee</button>
        </div>
      </form>
      <div className="grid gap-4 md:grid-cols-2">
        {employees.map((employee) => (
          <div key={employee.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">{employee.name}</h3>
            <p className="mt-1 text-sm text-slate-600">{employee.email}</p>
            <p className="mt-2 text-sm text-slate-500">{employee.department || 'No department'} • {employee.role || 'No role'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
