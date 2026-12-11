"use client";

import { Button } from "antd";
import styles from "./Deals.module.css";

const text =
  "Breathe in the crisp air and witness breathtaking peaks.Perfect for trekkers, dreamers, and peace seekers alike.Adventure begins where the roads end";

const places = [
  { id: 1, title: "Churieto Pagoda", image: "/images/popular2.jpg" },
  { id: 2, title: "Churieto Pagoda", image: "/images/trees1.jpg" },
];

export default function Deals() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <span>Up to 40% Off on Holiday Packages</span>
        <h2>
          Limited Time Deals on
          <br />
          Dream Destinations!
        </h2>
        <Button className={styles.button}>Book now</Button>
      </div>

      <div className={styles.slider}>
        {places.map((place) => (
          <article key={place.id} className={styles.card}>
            <img src={place.image} alt={place.title} />
            <div>
              <h3>{place.title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
