import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '',
    description: ''
  });

  const loadCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data.data || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Unable to load categories');
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/categories', form);

      setForm({
        name: '',
        description: ''
      });

      loadCategories();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Unable to save category');
    }
  };

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">
          Asset Categories
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Group assets by category for reporting and filtering.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 space-y-4"
      >
        <input
          className="w-full rounded-lg border px-3 py-2"
          placeholder="Category Name"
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

        <button className="rounded-lg bg-[#10B981] px-4 py-2 text-white">
          Save Category
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">

        {categories.map((category) => (

          <div
            key={category.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-semibold text-slate-900">
              {category.name}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {category.description || 'No description provided.'}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}