const modules = [
  { name: 'Users & Roles', color: 'bg-[#2563EB]' },
  { name: 'Departments', color: 'bg-[#1E293B]' },
  { name: 'Employees', color: 'bg-[#10B981]' },
  { name: 'Assets', color: 'bg-[#F59E0B]' },
  { name: 'Maintenance', color: 'bg-[#EF4444]' },
  { name: 'Audit', color: 'bg-[#2563EB]' }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#2563EB]">Executive Overview</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">AssetFlow ERP Workspace</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Monitor operations, track assets, coordinate maintenance, and keep audits aligned from one modern dashboard.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Active Assets', value: '1,248', tone: 'text-[#2563EB]' },
          { label: 'Pending Maintenance', value: '24', tone: 'text-[#F59E0B]' },
          { label: 'Open Audit Items', value: '8', tone: 'text-[#10B981]' }
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className={`mt-2 text-3xl font-semibold ${item.tone}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <div key={module.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`h-2 w-16 rounded-full ${module.color}`} />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{module.name}</h3>
            <p className="mt-2 text-sm text-slate-500">Ready for CRUD workflows and reporting integration.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
