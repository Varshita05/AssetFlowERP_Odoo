import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Activity() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get('/activity');
      setItems(data.data || []);
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Activity Logs</h1>
        <p className="mt-2 text-sm text-slate-600">Review recent actions performed in the workspace.</p>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">{item.action}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
