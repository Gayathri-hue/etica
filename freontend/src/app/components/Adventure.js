import { Backpack, FlameKindling, Map, Mountain, Signpost, Tent } from "lucide-react";
import styles from "./Adventure.module.css";

const activities = [
  { name: "Adventure", Icon: Mountain },
  { name: "Trekking", Icon: Backpack },
  { name: "Camp Fire", Icon: FlameKindling },
  { name: "Camping", Icon: Tent },
  { name: "Off Road", Icon: Signpost },
  { name: "Exploring", Icon: Map },
];

export default function Adventure() {
  return (
    <section className={styles.section}>
      <h2>Adventure &amp; Activity</h2>
      <p>
        These are adventures and activities we provide to our travelers.hese adventure activities are often
        organized by experienced guides and instructors who prioritize safety while ensuring participants
        have an unforgettable and adrenaline-pumping experience
      </p>

      <div className={styles.grid}>
        {activities.map(({ name, Icon }) => (
          <div key={name} className={styles.card}>
            <Icon strokeWidth={1.2} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
