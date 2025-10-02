"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function Home() {
  // Customer state and form
  const { register: registerCustomer, handleSubmit: handleCustomer, reset: resetCustomer } = useForm();
  const [customers, setCustomers] = useState([]);

  // Category state and form
  const { register: registerCategory, handleSubmit: handleCategory, reset: resetCategory } = useForm();
  const [categories, setCategories] = useState([]);

  // Product state and form
  const { register: registerProduct, handleSubmit: handleProduct, reset: resetProduct } = useForm();
  const [products, setProducts] = useState([]);

  // Fetch functions
  async function fetchCustomers() {
    const res = await fetch("/fin-customer/api/customer");
    setCustomers(await res.json());
  }
  async function fetchCategories() {
    const res = await fetch("/fin-customer/api/category");
    setCategories(await res.json());
  }
  async function fetchProducts() {
    const res = await fetch("/fin-customer/api/product");
    setProducts(await res.json());
  }

  // Create functions
  const createCustomer = async (data) => {
    await fetch("/fin-customer/api/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    resetCustomer();
    fetchCustomers();
  };
  const createCategory = async (data) => {
    await fetch("/fin-customer/api/category", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    resetCategory();
    fetchCategories();
  };
  const createProduct = async (data) => {
    await fetch("/fin-customer/api/product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    resetProduct();
    fetchProducts();
  };

  // Delete functions
  const deleteCustomer = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(`/fin-customer/api/customer/${id}`, { method: "DELETE" });
    fetchCustomers();
  };
  const deleteCategory = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(`/fin-customer/api/category/${id}`, { method: "DELETE" });
    fetchCategories();
  };
  const deleteProduct = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(`/fin-customer/api/product/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  useEffect(() => {
    fetchCustomers();
    fetchCategories();
    fetchProducts();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", padding: 24, border: "1px solid #eee", borderRadius: 12, background: "#f8fafc", boxShadow: "0 2px 8px #e0e7ef" }}>
      <h1 style={{ textAlign: "center", color: "#1976d2", marginBottom: 32, fontWeight: 700, letterSpacing: 1 }}>Stock Management V1</h1>
      {/* Customers */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ color: "#1976d2", marginBottom: 12 }}>Customers</h2>
        <form onSubmit={handleCustomer(createCustomer)} style={{ marginBottom: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input {...registerCustomer("name")} placeholder="Name" required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <input {...registerCustomer("email")} placeholder="Email" required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <input {...registerCustomer("phone")} placeholder="Phone" style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <input {...registerCustomer("address")} placeholder="Address" style={{ flex: 2, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <button type="submit" style={{ padding: "8px 18px", background: "#1976d2", color: "white", border: "none", borderRadius: 6, fontWeight: 600 }}>Add</button>
        </form>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {customers.map((c) => (
            <li key={c._id} style={{ background: "#fff", marginBottom: 10, padding: 12, borderRadius: 8, boxShadow: "0 1px 4px #e0e7ef", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>
                <b>{c.name}</b> <span style={{ color: "#888" }}>({c.email})</span>
                {c.phone && <span style={{ marginLeft: 8, color: "#555" }}>📞 {c.phone}</span>}
                {c.address && <span style={{ marginLeft: 8, color: "#555" }}>🏠 {c.address}</span>}
              </span>
              <button onClick={deleteCustomer(c._id)} style={{ background: "#e53935", color: "white", border: "none", borderRadius: 4, padding: "6px 12px", cursor: "pointer" }}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
      {/* Categories */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ color: "#1976d2", marginBottom: 12 }}>Categories</h2>
        <form onSubmit={handleCategory(createCategory)} style={{ marginBottom: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input {...registerCategory("name")} placeholder="Name" required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <input {...registerCategory("order")} placeholder="Order" type="number" style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <button type="submit" style={{ padding: "8px 18px", background: "#1976d2", color: "white", border: "none", borderRadius: 6, fontWeight: 600 }}>Add</button>
        </form>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {categories.map((cat) => (
            <li key={cat._id} style={{ background: "#fff", marginBottom: 10, padding: 12, borderRadius: 8, boxShadow: "0 1px 4px #e0e7ef", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>
                <b>{cat.name}</b> <span style={{ color: "#888" }}>(Order: {cat.order})</span>
              </span>
              <button onClick={deleteCategory(cat._id)} style={{ background: "#e53935", color: "white", border: "none", borderRadius: 4, padding: "6px 12px", cursor: "pointer" }}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
      {/* Products */}
      <section>
        <h2 style={{ color: "#1976d2", marginBottom: 12 }}>Products</h2>
        <form onSubmit={handleProduct(createProduct)} style={{ marginBottom: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input {...registerProduct("name")} placeholder="Name" required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <input {...registerProduct("price")} placeholder="Price" type="number" required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <input {...registerProduct("category")} placeholder="CategoryId" style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #ccc" }} />
          <button type="submit" style={{ padding: "8px 18px", background: "#1976d2", color: "white", border: "none", borderRadius: 6, fontWeight: 600 }}>Add</button>
        </form>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {products.map((p) => (
            <li key={p._id} style={{ background: "#fff", marginBottom: 10, padding: 12, borderRadius: 8, boxShadow: "0 1px 4px #e0e7ef", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>
                <b>{p.name}</b> <span style={{ color: "#888" }}>(${p.price})</span>
                {p.category && <span style={{ marginLeft: 8, color: "#555" }}>- Category: {p.category}</span>}
              </span>
              <button onClick={deleteProduct(p._id)} style={{ background: "#e53935", color: "white", border: "none", borderRadius: 4, padding: "6px 12px", cursor: "pointer" }}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
