"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function CustomerPage() {
  const { register, handleSubmit, reset } = useForm();
  const [customers, setCustomers] = useState([]);

  async function fetchCustomers() {
    const res = await fetch("/api/customer");
    const data = await res.json();
    setCustomers(data);
  }

  const createCustomer = async (data) => {
    await fetch("/api/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    reset();
    fetchCustomers();
  };

  const deleteCustomer = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(`/api/customer/${id}`, { method: "DELETE" });
    fetchCustomers();
  };

  useEffect(() => { fetchCustomers(); }, []);

  return (
    <div>
      <h1>Customers</h1>
      <form onSubmit={handleSubmit(createCustomer)}>
        <input {...register("name")} placeholder="Name" required />
        <input {...register("email")} placeholder="Email" required />
        <input {...register("phone")} placeholder="Phone" />
        <input {...register("address")} placeholder="Address" />
        <button type="submit">Add Customer</button>
      </form>
      <ul>
        {customers.map((c) => (
          <li key={c._id}>
            {c.name} ({c.email}) <button onClick={deleteCustomer(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
