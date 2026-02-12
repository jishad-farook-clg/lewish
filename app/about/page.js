import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";
import Image from "next/image";

export default function About() {
  return (
    <main>
      <Navbar />
      <div className={styles.header}>
        <div className={styles.overlay}></div>
        <div className={styles.content}>
          <h1>Our Story</h1>
          <p>The essence of elegance, designed for you.</p>
        </div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.section}>
          <div className={styles.text}>
            <h2>About LEWISH</h2>
            <p>
              LEWISH was born from a passion for timeless elegance and modern fashion. 
              We believe that every dress tells a story, and we are here to help you tell yours.
              Based in the heart of the UAE, we curate a collection of premium dresses 
              that blend luxury fabrics with contemporary designs.
            </p>
            <p>
              "Make it yours" is not just our tagline; it is our promise. Whether it's an evening gala, 
              a cocktail party, or a special celebration, we have the perfect outfit waiting for you.
            </p>
          </div>
          <div className={styles.imageWrapper}>
            <Image 
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop" 
              alt="About LEWISH" 
              width={600} 
              height={400} 
              className={styles.image}
            />
          </div>
        </div>

        <div className={styles.contact}>
            <h2>Contact Us</h2>
            <p>We deliver across all Emirates in the UAE.</p>
            <div className={styles.contactInfo}>
                <p><strong>Email:</strong> info@lewish.ae</p>
                <p><strong>WhatsApp:</strong> +971 50 123 4567</p>
                <p><strong>Location:</strong> Dubai Design District, UAE</p>
            </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
