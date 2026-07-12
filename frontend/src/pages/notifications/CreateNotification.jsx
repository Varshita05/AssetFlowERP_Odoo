import { useEffect, useState } from "react";
import api from "../../services/api";

export default function CreateNotification() {

    const [employees, setEmployees] = useState([]);

    const [form, setForm] = useState({
        title: "",
        message: "",
        type: "GENERAL",
        employeeId: ""
    });

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        const res = await api.get("/employees");
        setEmployees(res.data.data);
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await api.post("/notifications", {
            title: form.title,
            message: form.message,
            type: form.type,
            employee: {
                id: form.employeeId
            }
        });

        alert("Notification created successfully.");

        setForm({
            title: "",
            message: "",
            type: "GENERAL",
            employeeId: ""
        });
    };

    return (
        <div className="max-w-3xl mx-auto p-8">

            <div className="bg-white rounded-2xl shadow p-8">

                <h2 className="text-2xl font-bold mb-6">
                    Create Notification
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Title"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <textarea
                        rows="5"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Message"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >
                        <option value="GENERAL">General</option>
                        <option value="ALLOCATION">Allocation</option>
                        <option value="BOOKING">Booking</option>
                        <option value="MAINTENANCE">Maintenance</option>
                        <option value="AUDIT">Audit</option>
                    </select>

                    <select
                        name="employeeId"
                        value={form.employeeId}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                        required
                    >
                        <option value="">
                            Select Employee
                        </option>

                        {employees.map(emp => (
                            <option
                                key={emp.id}
                                value={emp.id}
                            >
                                {emp.fullName}
                            </option>
                        ))}
                    </select>

                    <button
                        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
                    >
                        Create Notification
                    </button>

                </form>

            </div>

        </div>
    );
}