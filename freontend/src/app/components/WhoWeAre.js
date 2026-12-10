"use client";

import { Avatar, Tag } from "antd";
import styles from "./WhoWeAre.module.css";

const avatars = [1, 2, 3, 4].map((n) => `/images/popular${n}.jpg`);

export default function WhoWeAre() {
  return (
    <section className={styles.section}>
      <div>
        <Tag className={styles.badge}>Who we are</Tag>
      </div>

      <div>
        <h2 className={styles.title}>
          <span>
            More than a travel agency we’re storytellers, planners, and
            explorers{" "}
          </span>
          Join thousands who trust us to craft seamless, meaningful journeys.
        </h2>

        <div className={styles.row}>
          <div className={styles.avatars}>
            {avatars.map((src) => (
              <Avatar key={src} src={src} className={styles.avatar} />
            ))}
          </div>
          <p>
            We believe travel is more than a destination. It&apos;s a journey
            that shapes you
          </p>
        </div>
      </div>
    </section>
  );
}
