import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Departments() {

  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    name: '',
    description: ''
  });

  const loadDepartments = async () => {
    try {
      const { data } = await api.get('/departments');
      setDepartments(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {

      await api.post('/departments', form);

      setForm({
        name: '',
        description: ''
      });

      loadDepartments();

    } catch (err) {
      alert(err.response?.data?.message || 'Unable to create department');
    }
  };

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">

        <h1 className="text-2xl font-semibold text-slate-900">
          Departments
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Create and manage organization departments.
        </p>

      </div>

      <form
        onSubmit={submit}
        className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 space-y-4"
      >

        <input
          className="w-full rounded-lg border px-3 py-2"
          placeholder="Department Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
          required
        />

        <textarea
          className="w-full rounded-lg border px-3 py-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value
            })
          }
        />

        <button className="rounded-lg bg-[#2563EB] px-4 py-2 text-white">
          Save Department
        </button>

      </form>

      <div className="grid gap-4 md:grid-cols-2">

        {departments.map((dept) => (

          <div
            key={dept.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >

            <h3 className="font-semibold text-slate-900">
              {dept.name}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {dept.description || 'No description provided.'}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}