import styles from "./ProductCard.module.css";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const mainImage = product.images?.[0] || product.image;
  const hoverImage = product.images?.[1] || mainImage;

  return (
    <Link href={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={mainImage}
          alt={product.name}
          fill
          className={`${styles.image} ${styles.mainImage}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <Image
          src={hoverImage}
          alt={`${product.name} hover`}
          fill
          className={`${styles.image} ${styles.hoverImage}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.isNew && <span className={styles.badge}>New</span>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>AED {product.price}</p>
      </div>
    </Link>
  );
}
