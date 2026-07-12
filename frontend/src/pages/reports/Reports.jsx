export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Reports & Analytics</h1>
        <p className="mt-2 text-sm text-slate-600">Use the operational data captured across departments, assets, and maintenance.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Asset utilization</h3>
          <p className="mt-2 text-sm text-slate-600">Track which assets are actively assigned versus kept in reserve.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Maintenance trends</h3>
          <p className="mt-2 text-sm text-slate-600">Analyze recurring issues and prioritize high-risk assets.</p>
        </div>
      </div>
    </div>
  );
}
