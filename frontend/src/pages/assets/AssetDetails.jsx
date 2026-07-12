import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";


export default function AssetDetails(){


  const {id}=useParams();

  const [asset,setAsset]=useState(null);



  useEffect(()=>{

    const load=async()=>{

      const {data}=await api.get(`/assets/${id}`);

      setAsset(data.data);

    };


    load();

  },[id]);



  if(!asset){

    return (
      <div className="p-6">
        Loading asset...
      </div>
    );

  }



  return (

    <div className="bg-white border rounded-2xl p-6 shadow-sm">


      <h1 className="text-2xl font-semibold">
        {asset.name}
      </h1>


      <div className="mt-5 space-y-2 text-slate-700">


        <p>
          <strong>Asset Tag:</strong>
          {" "}
          {asset.assetTag}
        </p>


        <p>
          <strong>Category:</strong>
          {" "}
          {asset.category?.name}
        </p>


        <p>
          <strong>Department:</strong>
          {" "}
          {asset.department?.name}
        </p>


        <p>
          <strong>Status:</strong>
          {" "}
          {asset.status}
        </p>


        <p>
          <strong>Assigned To:</strong>
          {" "}
          {asset.assignedTo?.fullName || "Not Assigned"}
        </p>


        <p>
          <strong>Purchase Date:</strong>
          {" "}
          {asset.purchaseDate || "N/A"}
        </p>


        <p>
          <strong>Warranty End:</strong>
          {" "}
          {asset.warrantyEnd || "N/A"}
        </p>


      </div>


    </div>

  );

}