import styles from "./Hero.module.css";
import Button from "./Button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Elegant Fashion for<br />Every Occasion
        </h1>
        <p className={styles.subtitle}>
          Delivered Across UAE. Experience luxury defined by you.
        </p>
        <Button variant="primary" href="/shop">Shop Now</Button>
      </div>
    </section>
  );
}
