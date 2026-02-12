import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { getProductById, getProducts } from "@/lib/data";
import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const whatsappMessage = `Hello I would like to order this dress: ${product.name}`;
  const whatsappLink = `https://wa.me/971562663213?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className={styles.imageGallery}>
            <div className={styles.mainImage}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                className={styles.img}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
          <div className={styles.details}>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.price}>AED {product.price}</p>
            
            <div className={styles.description}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className={styles.sizes}>
              <h3>Available Sizes</h3>
              <div className={styles.sizeGrid}>
                {product.sizes.map((size) => (
                  <span key={size} className={styles.size}>{size}</span>
                ))}
              </div>
            </div>

            <div className={styles.actions}>
              <Button variant="primary" className={styles.orderBtn} href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Order Now via WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
