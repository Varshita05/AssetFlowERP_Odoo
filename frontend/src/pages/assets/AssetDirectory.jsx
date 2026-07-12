import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AssetDirectory() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get('/assets');
      setAssets(data.data || []);
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Asset Directory</h1>
        <p className="mt-2 text-sm text-slate-600">Review the current asset inventory and status.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {assets.map((asset) => (
          <div key={asset.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">{asset.name}</h3>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{asset.status}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Category: {asset.category || 'Uncategorized'}</p>
            <p className="mt-1 text-sm text-slate-600">Location: {asset.location || 'Unknown'}</p>
            <p className="mt-1 text-sm text-slate-600">Assigned to: {asset.assignedTo || 'Unassigned'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
