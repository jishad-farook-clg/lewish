"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./ImageGallery.module.css";

export default function ImageGallery({ images, name }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrapper}>
        <Image
          src={activeImage}
          alt={name}
          fill
          className={styles.mainImage}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className={styles.thumbnails}>
        {images.map((img, index) => (
          <div 
            key={index} 
            className={`${styles.thumbnailWrapper} ${activeImage === img ? styles.active : ""}`}
            onClick={() => setActiveImage(img)}
          >
            <Image
              src={img}
              alt={`${name} thumbnail ${index + 1}`}
              fill
              className={styles.thumbnail}
              sizes="100px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
