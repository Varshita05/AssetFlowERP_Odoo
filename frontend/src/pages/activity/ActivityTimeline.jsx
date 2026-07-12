import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ActivityTimeline() {

    const [activities, setActivities] = useState([]);

    useEffect(() => {
        loadActivities();
    }, []);

    const loadActivities = async () => {
        const res = await api.get("/activity");
        setActivities(res.data.data);
    };

    const deleteActivity = async (id) => {

        if (!window.confirm("Delete this activity?")) return;

        await api.delete(`/activity/${id}`);
        loadActivities();
    };

    return (
        <div className="p-8">

            <h1 className="text-3xl font-bold mb-8">
                Activity Logs
            </h1>

            <div className="space-y-6">

                {activities.map((activity) => (

                    <div
                        key={activity.id}
                        className="bg-white rounded-2xl shadow p-6 border-l-4 border-blue-600"
                    >

                        <div className="flex justify-between items-start">

                            <div>

                                <h2 className="text-lg font-bold">

                                    {activity.action}

                                </h2>

                                <p className="text-blue-600 font-medium">

                                    {activity.moduleName}

                                </p>

                            </div>

                            <button
                                onClick={() => deleteActivity(activity.id)}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                            >
                                Delete
                            </button>

                        </div>

                        <div className="mt-4 space-y-2">

                            <p>
                                <strong>Employee:</strong>{" "}
                                {activity.employee?.fullName || activity.employee?.email || 'System'}
                            </p>

                            <p>
                                <strong>Description:</strong>{" "}
                                {activity.description}
                            </p>

                            <p className="text-gray-500 text-sm">
                                {activity.activityTime}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}