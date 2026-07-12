import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    departmentId: '',
    position: '',
    phone: ''
  });

  const loadEmployees = async () => {
    const { data } = await api.get('/employees');
    setEmployees(data.data || []);
  };

  const loadDepartments = async () => {
    const { data } = await api.get('/departments');
    setDepartments(data.data || []);
  };

  useEffect(() => {
    loadEmployees();
    loadDepartments();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await api.post('/employees', {
      fullName: form.fullName,
      email: form.email,
      position: form.position,
      phone: form.phone,
      department: {
        id: Number(form.departmentId)
      }
    });

    setForm({
      fullName: '',
      email: '',
      departmentId: '',
      position: '',
      phone: ''
    });

    loadEmployees();
  };

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">
          Employees
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Maintain employee profiles and ownership details.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 grid gap-4 md:grid-cols-2"
      >

        <input
          className="rounded-lg border px-3 py-2"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) =>
            setForm({ ...form, fullName: e.target.value })
          }
          required
        />

        <input
          className="rounded-lg border px-3 py-2"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <select
          className="rounded-lg border px-3 py-2"
          value={form.departmentId}
          onChange={(e) =>
            setForm({ ...form, departmentId: e.target.value })
          }
          required
        >
          <option value="">Select Department</option>

          {departments.map((dept) => (
            <option key={dept.id} value={dept.id}>
              {dept.name}
            </option>
          ))}
        </select>

        <input
          className="rounded-lg border px-3 py-2"
          placeholder="Position"
          value={form.position}
          onChange={(e) =>
            setForm({ ...form, position: e.target.value })
          }
        />

        <input
          className="rounded-lg border px-3 py-2 md:col-span-2"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <div className="md:col-span-2">
          <button className="rounded-lg bg-[#F59E0B] px-4 py-2 text-white">
            Save Employee
          </button>
        </div>

      </form>

      <div className="grid gap-4 md:grid-cols-2">

        {employees.map((employee) => (

          <div
            key={employee.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >

            <h3 className="font-semibold text-slate-900">
              {employee.fullName}
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              {employee.email}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              <strong>Department:</strong>{' '}
              {employee.department?.name || 'N/A'}
            </p>

            <p className="text-sm text-slate-500">
              <strong>Position:</strong>{' '}
              {employee.position || 'N/A'}
            </p>

            <p className="text-sm text-slate-500">
              <strong>Phone:</strong>{' '}
              {employee.phone || 'N/A'}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}