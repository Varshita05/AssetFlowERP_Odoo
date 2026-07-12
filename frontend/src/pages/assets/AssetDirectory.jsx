import { useEffect, useState } from "react";
import api from "../../services/api";


export default function AssetDirectory(){

  const [assets,setAssets]=useState([]);


  const loadAssets=async()=>{

    const {data}=await api.get("/assets");

    setAssets(data.data || []);

  };


  useEffect(()=>{
    loadAssets();
  },[]);



  return (

    <div className="space-y-6">


      <div className="bg-white border rounded-2xl p-6">

        <h1 className="text-2xl font-semibold">
          Asset Directory
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          View and manage organization assets.
        </p>

      </div>



      <div className="grid md:grid-cols-2 gap-4">


      {
        assets.map(asset=>(

          <div
            key={asset.id}
            className="bg-white border rounded-2xl p-5 shadow-sm"
          >

            <h2 className="font-semibold text-lg">
              {asset.name}
            </h2>


            <p className="text-sm text-slate-600">
              Tag: {asset.assetTag}
            </p>


            <p className="text-sm">
              Category:
              {" "}
              {asset.category?.name || "N/A"}
            </p>


            <p className="text-sm">
              Department:
              {" "}
              {asset.department?.name || "N/A"}
            </p>


            <p className="text-sm">
              Status:
              {" "}
              {asset.status}
            </p>


            <p className="text-sm">
              Warranty:
              {" "}
              {asset.warrantyEnd || "N/A"}
            </p>


          </div>


        ))
      }


      </div>


    </div>

  );

}