import { useEffect, useState } from "react";
import api from "../../services/api";

export default function CreateMaintenance() {

  const [assets, setAssets] = useState([]);

  const [form, setForm] = useState({
    assetId: "",
    issue: "",
    priority: "MEDIUM",
    status: "OPEN"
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

      await api.post("/maintenance", {

        asset: {
          id: Number(form.assetId)
        },

        issue: form.issue,

        priority: form.priority,

        status: form.status

      });

      alert("Maintenance ticket created");

      setForm({
        assetId: "",
        issue: "",
        priority: "MEDIUM",
        status: "OPEN"
      });

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Unable to create maintenance request"
      );

    }

  };

  return (

    <div className="space-y-6">

      <div className="bg-white border rounded-2xl p-6">

        <h1 className="text-2xl font-semibold">
          Create Maintenance Ticket
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          Report maintenance issues for organization assets.
        </p>

      </div>

      <form
        onSubmit={submit}
        className="bg-white border rounded-2xl p-6 grid md:grid-cols-2 gap-4"
      >

        <select
          className="border rounded-lg px-3 py-2"
          value={form.assetId}
          onChange={(e) =>
            setForm({ ...form, assetId: e.target.value })
          }
          required
        >

          <option value="">
            Select Asset
          </option>

          {assets.map(asset => (

            <option
              key={asset.id}
              value={asset.id}
            >
              {asset.name}
            </option>

          ))}

        </select>

        <select
          className="border rounded-lg px-3 py-2"
          value={form.priority}
          onChange={(e) =>
            setForm({ ...form, priority: e.target.value })
          }
        >

          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>

        </select>

        <textarea
          className="border rounded-lg px-3 py-2 md:col-span-2"
          rows="4"
          placeholder="Describe the issue..."
          value={form.issue}
          onChange={(e) =>
            setForm({ ...form, issue: e.target.value })
          }
          required
        />

        <select
          className="border rounded-lg px-3 py-2"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >

          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN PROGRESS</option>
          <option value="COMPLETED">COMPLETED</option>

        </select>

        <button className="md:col-span-2 bg-red-600 text-white rounded-lg py-2">
          Create Ticket
        </button>

      </form>

    </div>

  );

}