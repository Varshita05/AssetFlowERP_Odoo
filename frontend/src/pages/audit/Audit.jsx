export default function Audit() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Audit Cycles</h1>
        <p className="mt-2 text-sm text-slate-600">Plan and review periodic asset and compliance checks.</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold text-slate-900">Quarterly audit checklist</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>Verify asset inventory against the directory.</li>
          <li>Review ownership and allocation records.</li>
          <li>Confirm maintenance follow-up actions were completed.</li>
        </ul>
      </div>
    </div>
  );
}
