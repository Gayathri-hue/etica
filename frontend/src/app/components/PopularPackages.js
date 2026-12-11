"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "antd";
import styles from "./popularpackage.module.css";

const packages = [1, 2, 3, 4].map((n) => ({
  id: n,
  image: `/images/popular${n}.jpg`,
  title: "Swiss Alps Adventure",
  description:
    "Embark on a scenic journey through the Swiss Alps with glacier tours, cable cars, and cozy chalets.Perfect for adventure lovers and photographers",
  duration: "7 Days / 6 Nights",
  price: "₹89,999",
}));

export default function PopularPackages() {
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
        <h2>Popular Packages</h2>
        <p>
          Packed with culture, adventure, and unforgettable sights don’t miss
          these hotspots
        </p>
      </div>

      <div className={styles.grid}>
        {packages.map((item, index) => (
          <div key={item.id} data-aos="fade-up" data-aos-delay={index * 150}>
            <article className={styles.card}>
              <img src={item.image} alt={item.title} />
              <div className={styles.blur} />
              <span className={styles.duration}>{item.duration}</span>

              <div className={styles.body}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className={styles.price}>
                  Starting from <strong>{item.price}</strong>
                </div>
                <Button block className={styles.button}>
                  View package
                </Button>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
