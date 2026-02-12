"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import Button from "@/components/Button";
import Link from "next/link";

export default function AddProduct() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    sizes: "S, M, L",
    category: "Dresses"
  });

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert sizes string to array
    const productData = {
        ...formData,
        sizes: formData.sizes.split(",").map(s => s.trim())
    };

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });

    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      alert("Failed to add product");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Add New Product</h1>
        <Link href="/admin/dashboard" className={styles.backLink}>Back to Dashboard</Link>
      </header>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label>Product Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Price (AED)</label>
          <input 
            type="number" 
            name="price" 
            value={formData.price} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Image URL</label>
          <input 
            type="url" 
            name="image" 
            value={formData.image} 
            onChange={handleChange} 
            placeholder="https://..." 
            required 
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Description</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            rows="4"
            required 
          />
        </div>

        <div className={styles.inputGroup}>
            <label>Sizes (comma separated)</label>
            <input
                type="text"
                name="sizes"
                value={formData.sizes}
                onChange={handleChange}
                placeholder="S, M, L, XL"
            />
        </div>

        <div className={styles.inputGroup}>
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
                <option value="Dresses">Dresses</option>
                <option value="Gowns">Gowns</option>
                <option value="Abayas">Abayas</option>
            </select>
        </div>

        <Button variant="primary" type="submit" className={styles.submitBtn}>
            Add Product
        </Button>
      </form>
    </div>
  );
}
