import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { getProducts } from "@/lib/data";
import styles from "./page.module.css";
import Link from "next/link";
import Button from "@/components/Button";

export default function Home() {
  const allProducts = getProducts();
  const featuredProducts = allProducts.slice(0, 4);

  return (
    <main>
      <Navbar />
      <Hero />

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.heading}>Featured Collection</h2>
          <div className={styles.grid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className={styles.centerBtn}>
            <Button variant="outline" href="/shop">View All Collection</Button>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.bgAlt}`}>
        <div className={styles.container}>
          <h2 className={styles.heading}>Why Choose LEWISH?</h2>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.icon}>✨</div>
              <h3>Premium Quality</h3>
              <p>Hand-picked fabrics ensuring luxury and comfort.</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.icon}>🚚</div>
              <h3>UAE-Wide Delivery</h3>
              <p>Fast and reliable shipping to your doorstep.</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.icon}>💎</div>
              <h3>Elegant Designs</h3>
              <p>Styles that make you stand out on every occasion.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.heading}>Testimonials</h2>
          <div className={styles.testimonials}>
            <div className={styles.testimonial}>
              <p>"Absolutely stunning! The dress fit perfectly and the fabric felt so expensive. Highly recommend LEWISH."</p>
              <span>- Sarah A., Dubai</span>
            </div>
             <div className={styles.testimonial}>
              <p>"Fast delivery and beautiful packaging. I felt like a queen wearing my new gown."</p>
              <span>- Fatima R., Abu Dhabi</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
