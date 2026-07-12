import { useEffect, useState } from "react";
import api from "../../services/api";

export default function AuditDirectory(){

  const [audits,setAudits]=useState([]);

  const load=async()=>{

    try{

      const {data}=await api.get("/audits");

      setAudits(data.data || []);

    }catch(err){

      console.error(err);

    }

  };

  useEffect(()=>{

    load();

  },[]);

  return(

    <div className="space-y-6">

      <div className="bg-white border rounded-2xl p-6">

        <h1 className="text-2xl font-semibold">
          Audit Directory
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          View all scheduled and completed audits.
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {
          audits.map(audit=>(

            <div
              key={audit.id}
              className="bg-white border rounded-2xl p-5 shadow-sm"
            >

              <h2 className="font-semibold text-lg">
                {audit.asset?.name || "N/A"}
              </h2>

              <p className="text-sm mt-2">
                <strong>Auditor:</strong> {audit.auditor}
              </p>

              <p className="text-sm">
                <strong>Date:</strong> {audit.auditDate}
              </p>

              <p className="text-sm">
                <strong>Status:</strong> {audit.status}
              </p>

              <p className="text-sm text-slate-600 mt-2">
                {audit.remarks || "No remarks"}
              </p>

            </div>

          ))
        }

      </div>

    </div>

  );

}