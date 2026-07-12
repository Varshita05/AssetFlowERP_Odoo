import { useEffect, useState } from "react";
import api from "../../services/api";

export default function NotificationDirectory() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        const res = await api.get("/notifications");
        setNotifications(res.data.data);
    };

    const markAsRead = async (id) => {

        await api.put(`/notifications/${id}/read`);

        loadNotifications();
    };

    const deleteNotification = async (id) => {

        if (!window.confirm("Delete notification?"))
            return;

        await api.delete(`/notifications/${id}`);

        loadNotifications();
    };

    return (

        <div className="p-8">

            <h1 className="text-3xl font-bold mb-8">
                Notifications
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {notifications.map(notification => (

                    <div
                        key={notification.id}
                        className="bg-white rounded-2xl shadow p-6"
                    >

                        <div className="flex justify-between mb-3">

                            <h2 className="font-bold text-lg">
                                {notification.title}
                            </h2>

                            <span
                                className={`text-xs px-3 py-1 rounded-full ${
                                    notification.read
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                }`}
                            >
                                {notification.read ? "Read" : "Unread"}
                            </span>

                        </div>

                        <p className="text-gray-600 mb-4">
                            {notification.message}
                        </p>

                        <p className="text-sm mb-2">
                            <strong>Type:</strong> {notification.type}
                        </p>

                        <p className="text-sm mb-2">
                            <strong>Employee:</strong>{" "}
                            {notification.employee?.fullName}
                        </p>

                        <p className="text-sm text-gray-500 mb-5">
                            {notification.createdAt}
                        </p>

                        <div className="flex gap-3">

                            {!notification.read && (

                                <button
                                    onClick={() =>
                                        markAsRead(notification.id)
                                    }
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                                >
                                    Mark Read
                                </button>

                            )}

                            <button
                                onClick={() =>
                                    deleteNotification(notification.id)
                                }
                                className="bg-red-600 text-white px-4 py-2 rounded-lg"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}