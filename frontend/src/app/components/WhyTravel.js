"use client";

import { Col, Row } from "antd";
import { ChartNoAxesColumnIncreasing, ChartPie, FolderHeart, Inbox, LayoutDashboard, Tags } from "lucide-react";
import styles from "./WhyTravel.module.css";

const features = [
  { title: "Best Price Guarantee", Icon: Tags, text: "Get unbeatable prices without compromising on quality.No hidden fees, just honest, value packed travel" },
  { title: "Expert Planning", Icon: ChartNoAxesColumnIncreasing, text: "Our travel specialists design every trip with your needs in mind.Enjoy hassle-free itineraries built just for you." },
  { title: "24/7 Support", Icon: LayoutDashboard, text: "We're always just a call or message away.Travel confidently with real-time assistance anytime." },
  { title: "Flexible Booking", Icon: Inbox, text: "Plans change and that's okay with us. Reschedule or cancel with ease and peace of mind." },
  { title: "Curated Destinations", Icon: FolderHeart, text: "Explore iconic spots and hidden gems around the world.Each destination is handpicked for unforgettable experiences." },
  { title: "All-in-One Travel Service", Icon: ChartPie, text: "From flights to stays to activities — book everything in one place.We simplify your journey from start to finish." },
];

export default function WhyTravel() {
  return (
    <section className={styles.section}>
      <h2>Why Travel With Us</h2>
      <p className={styles.intro}>
        With years of experience and a global network of trusted partners,we ensure every detail is taken care of,
        so you can travel stress-free.Whether it&apos;s a weekend escape or a month-long adventure, we’re with you
        all the way.
      </p>

      <Row className={styles.grid}>
        {features.map(({ title, Icon, text }) => (
          <Col key={title} xs={24} md={8} className={styles.item}>
            <Icon strokeWidth={1.3} />
            <h3>{title}</h3>
            <p>{text}</p>
          </Col>
        ))}
      </Row>
    </section>
  );
}
