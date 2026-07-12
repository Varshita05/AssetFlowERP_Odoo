import { useEffect, useState } from "react";
import api from "../../services/api";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

const COLORS = [
    "#2563eb",
    "#16a34a",
    "#f59e0b",
    "#dc2626",
    "#7c3aed",
    "#0891b2"
];

export default function Reports() {

    const [dashboard, setDashboard] = useState({});
    const [statusSummary, setStatusSummary] = useState([]);
    const [departmentSummary, setDepartmentSummary] = useState([]);

    useEffect(() => {
        loadReports();
    }, []);

    async function loadReports() {

        const dashboardRes = await api.get("/reports/dashboard");
        const statusRes = await api.get("/reports/assets/status");
        const departmentRes = await api.get("/reports/assets/department");

        setDashboard(dashboardRes.data.data);
        setStatusSummary(statusRes.data.data);
        setDepartmentSummary(departmentRes.data.data);
    }

    return (

        <div className="p-8 space-y-8">

            <h1 className="text-3xl font-bold">
                Reports & Analytics
            </h1>

            {/* KPI Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                <Card
                    title="Total Assets"
                    value={dashboard.totalAssets}
                />

                <Card
                    title="Allocated"
                    value={dashboard.allocatedAssets}
                />

                <Card
                    title="Available"
                    value={dashboard.availableAssets}
                />

                <Card
                    title="Employees"
                    value={dashboard.totalEmployees}
                />

                <Card
                    title="Departments"
                    value={dashboard.totalDepartments}
                />

                <Card
                    title="Bookings"
                    value={dashboard.totalBookings}
                />

                <Card
                    title="Maintenance"
                    value={dashboard.totalMaintenance}
                />

                <Card
                    title="Audits"
                    value={dashboard.totalAudits}
                />

            </div>

            {/* Charts */}

            <div className="grid lg:grid-cols-2 gap-8">

                <div className="bg-white rounded-2xl shadow p-6">

                    <h2 className="font-bold text-xl mb-4">

                        Asset Status

                    </h2>

                    <ResponsiveContainer width="100%" height={350}>

                        <PieChart>

                            <Pie
                                data={statusSummary}
                                dataKey="count"
                                nameKey="status"
                                outerRadius={120}
                                label
                            >

                                {statusSummary.map((entry, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                <div className="bg-white rounded-2xl shadow p-6">

                    <h2 className="font-bold text-xl mb-4">

                        Department-wise Assets

                    </h2>

                    <ResponsiveContainer width="100%" height={350}>

                        <BarChart
                            data={departmentSummary}
                        >

                            <CartesianGrid strokeDasharray="3 3"/>

                            <XAxis
                                dataKey="department"
                            />

                            <YAxis/>

                            <Tooltip/>

                            <Legend/>

                            <Bar
                                dataKey="count"
                                fill="#2563eb"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>

    );
}

function Card({title, value}) {

    return (

        <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">

                {title}

            </p>

            <h2 className="text-3xl font-bold mt-2">

                {value ?? 0}

            </h2>

        </div>

    );

}