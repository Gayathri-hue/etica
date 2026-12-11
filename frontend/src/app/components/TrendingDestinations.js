"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "antd";
import styles from "./TrendingDestinations.module.css";

export default function TrendingDestinations({ items }) {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.heading} data-aos="fade-up">
        <h2>Top Trending Destinations</h2>
        <p>
          Packed with culture, adventure, and unforgettable sights don’t miss
          these hotspots
        </p>
      </div>

      <div className={styles.grid}>
        {items.map((item, index) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={(index % 4) * 150}
          >
            <article className={styles.card}>
              <img src={item.image} alt={item.title} />
              <div className={styles.blur} />
              <div className={styles.body}>
                <div className={styles.dots}>
                  <i />
                  <i />
                  <i />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Button block className={styles.button}>
                  Plan Your Trip
                </Button>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
