import { useEffect, useState } from "react";
import api from "../../services/api";

export default function BookingDirectory() {

  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    const { data } = await api.get("/bookings");
    setBookings(data.data || []);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="space-y-6">

      <div className="bg-white border rounded-2xl p-6">
        <h1 className="text-2xl font-semibold">
          Booking Directory
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {bookings.map(booking => (

          <div
            key={booking.id}
            className="bg-white border rounded-2xl p-5 shadow-sm"
          >

            <h2 className="font-semibold">
              {booking.resourceName}
            </h2>

            <p className="text-sm">
              Employee: {booking.bookedBy?.fullName || "N/A"}
            </p>

            <p className="text-sm">
              Date: {booking.bookingDate}
            </p>

            <p className="text-sm">
              Time: {booking.startTime} - {booking.endTime}
            </p>

            <p className="text-sm">
              Status: {booking.status}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}