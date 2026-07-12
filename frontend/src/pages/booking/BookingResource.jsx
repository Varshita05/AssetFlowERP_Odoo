import { useEffect, useState } from "react";
import api from "../../services/api";

export default function BookResource() {

  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    resourceName: "",
    bookedBy: "",
    bookingDate: "",
    startTime: "",
    endTime: "",
    status: "BOOKED"
  });

  const loadEmployees = async () => {
    const { data } = await api.get("/employees");
    setEmployees(data.data || []);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/bookings", {
      resourceName: form.resourceName,
      bookedBy: {
        id: Number(form.bookedBy)
      },
      bookingDate: form.bookingDate,
      startTime: form.startTime,
      endTime: form.endTime,
      status: form.status
    });

    alert("Booking created");

    setForm({
      resourceName: "",
      bookedBy: "",
      bookingDate: "",
      startTime: "",
      endTime: "",
      status: "BOOKED"
    });
  };

  return (
    <div className="space-y-6">

      <div className="bg-white border rounded-2xl p-6">
        <h1 className="text-2xl font-semibold">
          Book Resource
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          Reserve shared organizational resources.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="bg-white border rounded-2xl p-6 grid md:grid-cols-2 gap-4"
      >

        <input
          className="border rounded-lg px-3 py-2"
          placeholder="Resource Name"
          value={form.resourceName}
          onChange={(e) =>
            setForm({ ...form, resourceName: e.target.value })
          }
          required
        />

        <select
          className="border rounded-lg px-3 py-2"
          value={form.bookedBy}
          onChange={(e) =>
            setForm({ ...form, bookedBy: e.target.value })
          }
          required
        >
          <option value="">Select Employee</option>

          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>
              {emp.fullName}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="border rounded-lg px-3 py-2"
          value={form.bookingDate}
          onChange={(e) =>
            setForm({ ...form, bookingDate: e.target.value })
          }
          required
        />

        <input
          type="time"
          className="border rounded-lg px-3 py-2"
          value={form.startTime}
          onChange={(e) =>
            setForm({ ...form, startTime: e.target.value })
          }
          required
        />

        <input
          type="time"
          className="border rounded-lg px-3 py-2"
          value={form.endTime}
          onChange={(e) =>
            setForm({ ...form, endTime: e.target.value })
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
          <option>BOOKED</option>
          <option>CANCELLED</option>
          <option>COMPLETED</option>
        </select>

        <button className="md:col-span-2 bg-blue-600 text-white rounded-lg py-2">
          Create Booking
        </button>

      </form>

    </div>
  );
}