import {useEffect,useState} from "react";
import {useParams} from "react-router-dom";
import api from "../../services/api";


export default function AllocationDetails(){

const {id}=useParams();

const [allocation,setAllocation]=useState(null);



useEffect(()=>{

 const load=async()=>{

 const {data}=await api.get(`/allocations/${id}`);

 setAllocation(data.data);

 };


 load();

},[id]);



if(!allocation)
return <div className="p-6">Loading...</div>;



return(

<div className="bg-white border rounded-2xl p-6">


<h1 className="text-2xl font-semibold">
Allocation Details
</h1>


<div className="mt-4 space-y-2">


<p>
<strong>Asset:</strong>
{" "}
{allocation.asset?.name}
</p>


<p>
<strong>Employee:</strong>
{" "}
{allocation.employee?.fullName}
</p>


<p>
<strong>Status:</strong>
{" "}
{allocation.status}
</p>


<p>
<strong>Allocated From:</strong>
{" "}
{allocation.allocatedFrom}
</p>


<p>
<strong>Allocated To:</strong>
{" "}
{allocation.allocatedTo || "Active"}
</p>


</div>


</div>

);

}