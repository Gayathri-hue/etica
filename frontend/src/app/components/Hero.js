"use client";

import { useState } from "react";
import { Button, Drawer } from "antd";
import { MapPin, Menu, Plane } from "lucide-react";
import styles from "./Hero.module.css";

const links = ["Home", "Service", "About", "Contact", "Blog"];

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section className={styles.hero}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>
            <MapPin />
            <Plane />
          </span>
          <span>
            <strong>Travel</strong>Destination
            <small>slogan here</small>
          </span>
        </div>

        <nav className={styles.nav}>
          {links.map((link, i) => (
            <a key={link} href="#" className={i === 0 ? styles.active : undefined}>{link}</a>
          ))}
        </nav>

        <div className={styles.auth}>
          <Button className={styles.signIn}>Sign in</Button>
          <Button className={styles.signUp}>Sign up</Button>
        </div>

        <Button
          className={styles.menu}
          aria-label="Open menu"
          icon={<Menu size={20} />}
          onClick={() => setOpen(true)}
        />
      </header>

      <Drawer title="Menu" open={open} onClose={() => setOpen(false)}>
        <div className={styles.drawer}>
          {links.map((link) => <a key={link} href="#">{link}</a>)}
          <Button>Sign in</Button>
          <Button type="primary">Sign up</Button>
        </div>
      </Drawer>

      <div className={styles.content}>
        <h1>Crafting Memorable<br />Trips, Made for You</h1>
        <p>Custom itineraries that match your style.<br />Every journey is one of a kind,</p>
        <Button className={styles.cta}>Plan Your Trip</Button>
      </div>
    </section>
  );
}
