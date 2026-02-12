"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import Button from "@/components/Button";
import Image from "next/image";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      router.push("/admin/login");
    } else {
      fetchProducts();
    }
  }, [router]);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  const deleteProduct = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchProducts();
      } else {
        alert("Failed to delete product");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/admin/login");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Admin Dashboard</h1>
        <div className={styles.actions}>
            <Button variant="primary" href="/admin/add-product">Add New Product</Button>
            <Button variant="outline" onClick={handleLogout} className={styles.logoutBtn}>Logout</Button>
        </div>
      </header>
      
      <div className={styles.grid}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <Image 
                src={product.image} 
                alt={product.name} 
                width={100} 
                height={100} 
                className={styles.image} 
              />
            </div>
            <div className={styles.info}>
              <h3>{product.name}</h3>
              <p>AED {product.price}</p>
            </div>
            <div className={styles.cardActions}>
              <button className={styles.deleteBtn} onClick={() => deleteProduct(product.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
