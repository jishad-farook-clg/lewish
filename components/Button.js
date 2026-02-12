import Link from "next/link";
import styles from "./Button.module.css";

export default function Button({ children, onClick, variant = "primary", className = "", href, ...props }) {
  if (href) {
    return (
      <Link href={href} className={`${styles.btn} ${styles[variant]} ${className}`} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={`${styles.btn} ${styles[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
