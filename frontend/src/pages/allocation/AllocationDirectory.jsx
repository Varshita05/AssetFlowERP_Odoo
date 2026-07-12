import { useEffect,useState } from "react";
import api from "../../services/api";


export default function AllocationDirectory(){

 const [allocations,setAllocations]=useState([]);


 const load=async()=>{

   const {data}=await api.get("/allocations");

   setAllocations(data.data || []);

 };


 useEffect(()=>{
   load();
 },[]);



 return(

 <div className="space-y-6">


 <div className="bg-white border rounded-2xl p-6">

 <h1 className="text-2xl font-semibold">
 Allocation Directory
 </h1>

 </div>



 <div className="grid md:grid-cols-2 gap-4">


 {
 allocations.map(item=>(

 <div
 key={item.id}
 className="bg-white border rounded-2xl p-5"
 >


 <h2 className="font-semibold">
 {item.asset?.name}
 </h2>


 <p className="text-sm">
 Employee:
 {" "}
 {item.employee?.fullName || "N/A"}
 </p>


 <p className="text-sm">
 Status:
 {" "}
 {item.status}
 </p>


 <p className="text-sm">
 From:
 {" "}
 {item.allocatedFrom}
 </p>


 </div>

 ))
 }


 </div>


 </div>

 );

}