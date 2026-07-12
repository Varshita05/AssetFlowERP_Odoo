import { useEffect, useState } from "react";
import api from "../../services/api";

export default function CreateAudit() {

  const [assets, setAssets] = useState([]);

  const [form, setForm] = useState({
    assetId: "",
    auditDate: "",
    auditor: "",
    remarks: "",
    status: "SCHEDULED"
  });

  const loadAssets = async () => {
    try {
      const { data } = await api.get("/assets");
      setAssets(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const submit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/audits", {

        asset: {
          id: Number(form.assetId)
        },

        auditDate: form.auditDate,

        auditor: form.auditor,

        remarks: form.remarks,

        status: form.status

      });

      alert("Audit created successfully");

      setForm({
        assetId: "",
        auditDate: "",
        auditor: "",
        remarks: "",
        status: "SCHEDULED"
      });

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Unable to create audit"
      );

    }

  };

  return (

    <div className="space-y-6">

      <div className="bg-white border rounded-2xl p-6">

        <h1 className="text-2xl font-semibold">
          Schedule Audit
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          Schedule and record asset audits.
        </p>

      </div>

      <form
        onSubmit={submit}
        className="bg-white border rounded-2xl p-6 grid md:grid-cols-2 gap-4"
      >

        <select
          className="border rounded-lg px-3 py-2"
          value={form.assetId}
          onChange={(e)=>setForm({...form,assetId:e.target.value})}
          required
        >

          <option value="">Select Asset</option>

          {
            assets.map(asset=>(
              <option key={asset.id} value={asset.id}>
                {asset.name}
              </option>
            ))
          }

        </select>

        <input
          type="date"
          className="border rounded-lg px-3 py-2"
          value={form.auditDate}
          onChange={(e)=>setForm({...form,auditDate:e.target.value})}
          required
        />

        <input
          className="border rounded-lg px-3 py-2"
          placeholder="Auditor Name"
          value={form.auditor}
          onChange={(e)=>setForm({...form,auditor:e.target.value})}
          required
        />

        <select
          className="border rounded-lg px-3 py-2"
          value={form.status}
          onChange={(e)=>setForm({...form,status:e.target.value})}
        >

          <option value="SCHEDULED">SCHEDULED</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="FAILED">FAILED</option>

        </select>

        <textarea
          className="border rounded-lg px-3 py-2 md:col-span-2"
          rows="4"
          placeholder="Remarks"
          value={form.remarks}
          onChange={(e)=>setForm({...form,remarks:e.target.value})}
        />

        <button className="md:col-span-2 bg-indigo-600 text-white rounded-lg py-2">
          Save Audit
        </button>

      </form>

    </div>

  );

}