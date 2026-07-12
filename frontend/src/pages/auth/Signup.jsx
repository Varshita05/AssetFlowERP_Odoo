import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', fullName: '', email: '' });

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/auth/register', form);
    localStorage.setItem('token', data.data.token);
    navigate('/dashboard');
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold">Create account</h2>
      <p className="mt-2 text-sm text-slate-500">Register a new organization account.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        <input type="password" className="w-full rounded-lg border px-3 py-2" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="w-full rounded-lg bg-[#10B981] px-4 py-2 text-white">Create account</button>
      </form>
    </div>
  );
}
