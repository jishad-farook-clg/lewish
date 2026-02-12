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

import ImageGallery from "@/components/ImageGallery";

// ... imports remain same ...

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  // Ensure images array is hydrated properly from single image if needed (though data migration handled this)
  const images = product.images?.length > 0 ? product.images : [product.image];

  const whatsappMessage = `Hello I would like to order this dress: ${product.name}`;
  const whatsappLink = `https://wa.me/919947587819?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className={styles.imageGallery}>
             <ImageGallery images={images} name={product.name} />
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
