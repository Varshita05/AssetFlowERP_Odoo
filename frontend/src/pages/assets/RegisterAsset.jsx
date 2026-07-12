import { useEffect, useState } from "react";
import api from "../../services/api";

export default function RegisterAsset() {

  const [categories, setCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    assetTag: "",
    name: "",
    categoryId: "",
    departmentId: "",
    status: "AVAILABLE",
    purchaseDate: "",
    warrantyEnd: "",
    assignedTo: ""
  });


  const loadData = async () => {
    try {

      const categoriesRes = await api.get("/categories");
      const departmentsRes = await api.get("/departments");
      const employeesRes = await api.get("/employees");

      setCategories(categoriesRes.data.data || []);
      setDepartments(departmentsRes.data.data || []);
      setEmployees(employeesRes.data.data || []);

    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    loadData();
  }, []);



  const submit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/assets", {

        assetTag: form.assetTag,

        name: form.name,

        category: {
          id: Number(form.categoryId)
        },

        department: {
          id: Number(form.departmentId)
        },

        status: form.status,

        purchaseDate: form.purchaseDate,

        warrantyEnd: form.warrantyEnd,

        assignedTo: form.assignedTo
          ? {
              id: Number(form.assignedTo)
            }
          : null

      });


      alert("Asset registered successfully");


      setForm({
        assetTag: "",
        name: "",
        categoryId: "",
        departmentId: "",
        status: "AVAILABLE",
        purchaseDate: "",
        warrantyEnd: "",
        assignedTo: ""
      });


    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Unable to register asset"
      );

    }

  };


  return (

    <div className="space-y-6">


      <div className="rounded-2xl bg-white p-6 shadow-sm border">

        <h1 className="text-2xl font-semibold text-slate-900">
          Register Asset
        </h1>

        <p className="text-sm text-slate-600 mt-2">
          Add new organizational assets.
        </p>

      </div>



      <form
        onSubmit={submit}
        className="grid md:grid-cols-2 gap-4 bg-white p-6 rounded-2xl border shadow-sm"
      >


        <input
          className="border rounded-lg px-3 py-2"
          placeholder="Asset Tag"
          value={form.assetTag}
          onChange={(e)=>setForm({...form,assetTag:e.target.value})}
          required
        />


        <input
          className="border rounded-lg px-3 py-2"
          placeholder="Asset Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
          required
        />



        <select
          className="border rounded-lg px-3 py-2"
          value={form.categoryId}
          onChange={(e)=>setForm({...form,categoryId:e.target.value})}
          required
        >

          <option value="">
            Select Category
          </option>

          {
            categories.map(category=>(
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))
          }

        </select>




        <select
          className="border rounded-lg px-3 py-2"
          value={form.departmentId}
          onChange={(e)=>setForm({...form,departmentId:e.target.value})}
          required
        >

          <option value="">
            Select Department
          </option>

          {
            departments.map(dept=>(
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))
          }

        </select>




        <select
          className="border rounded-lg px-3 py-2"
          value={form.status}
          onChange={(e)=>setForm({...form,status:e.target.value})}
        >

          <option>AVAILABLE</option>
          <option>ASSIGNED</option>
          <option>MAINTENANCE</option>
          <option>RETIRED</option>

        </select>



        <select
          className="border rounded-lg px-3 py-2"
          value={form.assignedTo}
          onChange={(e)=>setForm({...form,assignedTo:e.target.value})}
        >

          <option value="">
            Assign Employee (optional)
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
          value={form.purchaseDate}
          onChange={(e)=>setForm({...form,purchaseDate:e.target.value})}
        />



        <input
          type="date"
          className="border rounded-lg px-3 py-2"
          value={form.warrantyEnd}
          onChange={(e)=>setForm({...form,warrantyEnd:e.target.value})}
        />



        <button
          className="md:col-span-2 bg-blue-600 text-white rounded-lg px-4 py-2"
        >
          Save Asset
        </button>


      </form>


    </div>

  );
}