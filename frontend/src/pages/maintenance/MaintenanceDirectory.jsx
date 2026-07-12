import { useEffect, useState } from "react";
import api from "../../services/api";

export default function MaintenanceDirectory() {

  const [maintenance, setMaintenance] = useState([]);

  const loadMaintenance = async () => {

    try {

      const { data } = await api.get("/maintenance");

      setMaintenance(data.data || []);

    } catch (err) {

      console.error(err);

    }

  };

  useEffect(() => {

    loadMaintenance();

  }, []);

  return (

    <div className="space-y-6">

      <div className="bg-white border rounded-2xl p-6">

        <h1 className="text-2xl font-semibold">
          Maintenance Directory
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          View all maintenance requests.
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {maintenance.map(item => (

          <div
            key={item.id}
            className="bg-white border rounded-2xl p-5 shadow-sm"
          >

            <h2 className="font-semibold text-lg">
              {item.asset?.name || "N/A"}
            </h2>

            <p className="text-sm text-slate-600 mt-2">
              {item.issue}
            </p>

            <p className="text-sm mt-2">
              <strong>Priority:</strong> {item.priority}
            </p>

            <p className="text-sm">
              <strong>Status:</strong> {item.status}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}