import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/data";
import styles from "./page.module.css";

export default function Shop() {
  const products = getProducts();

  return (
    <main>
      <Navbar />
      <div className={styles.header}>
        <div className={styles.overlay}></div>
        <div className={styles.content}>
          <h1>Shop Collection</h1>
          <p>Discover our latest arrivals</p>
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
