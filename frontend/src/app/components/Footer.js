"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import styles from "./footer.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"] });

const columns = [
  { title: "Company", links: ["About", "Features", "Works", "Career"] },
  {
    title: "Help",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "Resources",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

export default function Footer() {
  // backend ready aana apram inga API call podu
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer className={`${styles.footer} ${poppins.className}`}>
      <div className={styles.subscribe}>
        <div className={styles.subscribeInner}>
          <div className={styles.imageBox}>
            {/* public/images/footer.jpg */}
            <Image
              src="/images/footer.jpg"
              alt="Photographer on a mountain"
              fill
              sizes="271px"
              className={styles.image}
            />
          </div>

          <div className={styles.content}>
            <h2 className={styles.heading}>
              Subscribe for Travel Tips,
              <br />
              Offers &amp; More
            </h2>
            <p className={styles.description}>
              Be the first to know about new destinations, limited-time offers,{" "}
              <br />
              and travel tips
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Enter name"
                aria-label="Name"
                required
              />
              <input
                type="email"
                placeholder="Email address"
                aria-label="Email address"
                required
              />
              <button type="submit">Get Updates</button>
            </form>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <h2 className={styles.tagline}>
          Travel Better,Travel
          <br />
          Smarter,Travel with Us
        </h2>

        <hr className={styles.line} />

        <div className={styles.grid}>
          <div>
            <h3 className={styles.aboutTitle}>About Travel Agency</h3>
            <p className={styles.aboutText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              dictum aliquet accumsan porta lectus ridiculus in mattis. Netus
              sodales in volutpat ullamcorper amet adipiscing fermentum.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className={styles.columnTitle}>{column.title}</h3>
              <ul className={styles.links}>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
