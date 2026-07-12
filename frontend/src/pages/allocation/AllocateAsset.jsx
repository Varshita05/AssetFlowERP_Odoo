import { useEffect, useState } from "react";
import api from "../../services/api";


export default function AllocateAsset(){

  const [assets,setAssets]=useState([]);
  const [employees,setEmployees]=useState([]);

  const [form,setForm]=useState({
    assetId:"",
    employeeId:"",
    allocatedFrom:"",
    allocatedTo:"",
    status:"ACTIVE"
  });


  const loadData=async()=>{

    const assetsResponse=await api.get("/assets");
    const employeesResponse=await api.get("/employees");

    setAssets(assetsResponse.data.data || []);
    setEmployees(employeesResponse.data.data || []);

  };


  useEffect(()=>{
    loadData();
  },[]);



  const submit=async(e)=>{

    e.preventDefault();


    await api.post("/allocations",{

      asset:{
        id:Number(form.assetId)
      },

      employee:{
        id:Number(form.employeeId)
      },

      allocatedFrom:form.allocatedFrom || null,

      allocatedTo:form.allocatedTo || null,

      status:form.status

    });


    alert("Asset allocated");


    setForm({
      assetId:"",
      employeeId:"",
      allocatedFrom:"",
      allocatedTo:"",
      status:"ACTIVE"
    });

  };



  return(

    <div className="space-y-6">


      <div className="bg-white border rounded-2xl p-6">

        <h1 className="text-2xl font-semibold">
          Allocate Asset
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          Assign assets to employees.
        </p>

      </div>



      <form
        onSubmit={submit}
        className="bg-white border rounded-2xl p-6 grid md:grid-cols-2 gap-4"
      >


        <select
          className="border rounded-lg px-3 py-2"
          value={form.assetId}
          onChange={(e)=>setForm({...form,assetId:e.target.value})}
          required
        >

          <option value="">
            Select Asset
          </option>


          {
            assets.map(asset=>(
              <option key={asset.id} value={asset.id}>
                {asset.name}
              </option>
            ))
          }

        </select>



        <select
          className="border rounded-lg px-3 py-2"
          value={form.employeeId}
          onChange={(e)=>setForm({...form,employeeId:e.target.value})}
          required
        >

          <option value="">
            Select Employee
          </option>


          {
            employees.map(emp=>(
              <option key={emp.id} value={emp.id}>
                {emp.fullName}
              </option>
            ))
          }

        </select>



        <input
          type="date"
          className="border rounded-lg px-3 py-2"
          value={form.allocatedFrom}
          onChange={(e)=>setForm({...form,allocatedFrom:e.target.value})}
        />


        <input
          type="date"
          className="border rounded-lg px-3 py-2"
          value={form.allocatedTo}
          onChange={(e)=>setForm({...form,allocatedTo:e.target.value})}
        />



        <select
          className="border rounded-lg px-3 py-2"
          value={form.status}
          onChange={(e)=>setForm({...form,status:e.target.value})}
        >

          <option value="ACTIVE">
            ACTIVE
          </option>

          <option value="RETURNED">
            RETURNED
          </option>

        </select>



        <button className="md:col-span-2 bg-blue-600 text-white rounded-lg py-2">
          Allocate Asset
        </button>


      </form>


    </div>

  );

}