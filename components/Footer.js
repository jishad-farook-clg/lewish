import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.column}>
          <h3 className={styles.logo}>LEWISH</h3>
          <p>Elegant Fashion for Every Occasion – Delivered Across UAE.</p>
        </div>
        <div className={styles.column}>
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/about">About Us</Link>
        </div>
        <div className={styles.column}>
          <h4>Contact</h4>
          <p>Email: info@lewish.ae</p>
          <p>Phone: +971 50 123 4567</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} LEWISH. All rights reserved.</p>
      </div>
    </footer>
  );
}
