import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { getProducts } from "@/lib/data";
import styles from "./page.module.css";
import Link from "next/link";
import Button from "@/components/Button";
import Image from "next/image";

export default function Home() {
  const allProducts = getProducts();
  const newArrivals = allProducts.filter(p => p.isNew).slice(0, 4);
  const featuredProducts = allProducts.filter(p => !p.isNew).slice(0, 4);

  return (
    <main>
      <Navbar />
      <Hero />

      {/* New Arrivals Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.heading}>New Arrivals</h2>
          <div className={styles.grid}>
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className={`${styles.section} ${styles.bgAlt}`}>
        <div className={styles.container}>
          <h2 className={styles.heading}>Shop by Category</h2>
          <div className={styles.categories}>
            <Link href="/shop" className={styles.categoryCard}>
              <div className={styles.catImageWrapper}>
                 <div className={styles.catOverlay}></div>
                 {/* Using unoptimized img tag for external generic placeholder if next/image config issues persist, but next/image is better */}
                 <Image 
                    src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop" 
                    alt="Dresses" 
                    fill
                    className={styles.catImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                 />
                 <span className={styles.catName}>Dresses</span>
              </div>
            </Link>
            <Link href="/shop" className={styles.categoryCard}>
              <div className={styles.catImageWrapper}>
                 <div className={styles.catOverlay}></div>
                 <Image 
                    src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop" 
                    alt="Gowns" 
                    fill
                    className={styles.catImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                 />
                 <span className={styles.catName}>Gowns</span>
              </div>
            </Link>
             <Link href="/shop" className={styles.categoryCard}>
              <div className={styles.catImageWrapper}>
                 <div className={styles.catOverlay}></div>
                 <Image 
                    src="https://images.unsplash.com/photo-1583846783214-7229a91b20ed?q=80&w=600&auto=format&fit=crop" 
                    alt="Abayas" 
                    fill
                    className={styles.catImage} 
                    sizes="(max-width: 768px) 100vw, 33vw"
                 />
                 <span className={styles.catName}>Abayas</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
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

      {/* Why Choose LEWISH */}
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

      {/* Newsletter */}
      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContent}>
            <h2>Join the World of LEWISH</h2>
            <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className={styles.newsletterForm}>
                <input type="email" placeholder="Enter your email address" />
                <button type="submit">Subscribe</button>
            </form>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.heading}>Testimonials</h2>
          <div className={styles.testimonials}>
            <div className={styles.testimonial}>
              <p>&quot;Absolutely stunning! The dress fit perfectly and the fabric felt so expensive. Highly recommend LEWISH.&quot;</p>
              <span>- Sarah A., Dubai</span>
            </div>
             <div className={styles.testimonial}>
              <p>&quot;Fast delivery and beautiful packaging. I felt like a queen wearing my new gown.&quot;</p>
              <span>- Fatima R., Abu Dhabi</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
