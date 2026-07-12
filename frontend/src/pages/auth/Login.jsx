import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/auth/login', form);
    localStorage.setItem('token', data.data.token);
    navigate('/dashboard');
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold">Login</h2>
      <p className="mt-2 text-sm text-slate-500">Access your AssetFlow account.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        <input type="password" className="w-full rounded-lg border px-3 py-2" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="w-full rounded-lg bg-[#2563EB] px-4 py-2 text-white">Sign in</button>
      </form>
    </div>
  );
}
