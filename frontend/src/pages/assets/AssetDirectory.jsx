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
          Browse active assets, current allocations, and warranty statuses for finance, IT, and operations.
        </p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
            <p className="text-sm text-slate-500">Total asset categories</p>
            <p className="text-xl font-semibold">3</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
            <p className="text-sm text-slate-500">Assets under active allocation</p>
            <p className="text-xl font-semibold">1</p>
          </div>
        </div>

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