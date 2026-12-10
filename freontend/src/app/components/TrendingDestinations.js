"use client";

import { Button } from "antd";
import styles from "./TrendingDestinations.module.css";

export default function TrendingDestinations({ items }) {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2>Top Trending Destinations</h2>
        <p>Packed with culture, adventure, and unforgettable sights don’t miss these hotspots</p>
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <article key={item.id} className={styles.card}>
            <img src={item.image} alt={item.title} />
            <div className={styles.blur} />
            <div className={styles.body}>
              <div className={styles.dots}><i /><i /><i /></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Button block className={styles.button}>Plan Your Trip</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
