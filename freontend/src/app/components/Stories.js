import Image from "next/image";
import { Poppins, DM_Sans } from "next/font/google";
import { ChevronRight } from "lucide-react";
import styles from "./story.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

// public/images/story1.jpg ... story4.jpg
const stories = [
  {
    date: "August 14,2024",
    title: ["What to Pack for a", "Winter Trek in the", "Himalayas"],
    text: [
      "Lorem ipsum dolor sit amet consectetur. Pellentesque id",
      "pellentesque risus malesuada tempor neque fames quis. Ut viverra",
    ],
    image: "/images/story5.jpg",
  },
  {
    date: "June 22,2024",
    title: ["Travioza Holidays", "and Events"],
    text: [
      "Lorem ipsum dolor sit amet consectetur. Pellentesque id",
      "pellentesque risus malesuada tempor neque fames quis. Ut viverra",
      "ac arcu et eu. Faucibus duis diam pretium maecenas risus.",
    ],
    image: "/images/story2.jpg",
  },
  {
    date: "June 05,2024",
    title: ["10 Hidden Gems in", "Europe You’ve Never", "Heard Of"],
    text: [
      "Lorem ipsum dolor sit amet consectetur. Pellentesque id",
      "pellentesque risus malesuada tempor neque fames quis. Ut viverra",
    ],
    image: "/images/story3.jpg",
  },
  {
    date: "September 10,2024",
    title: ["Top 7 Travel Apps for", "Stress Free Journeys"],
    text: [
      "Lorem ipsum dolor sit amet consectetur. Pellentesque id",
      "pellentesque risus malesuada tempor neque fames quis. Ut viverra",
      "ac arcu et eu. Faucibus duis diam pretium maecenas risus.",
    ],
    image: "/images/story4.jpg",
  },
];

export default function Stories() {
  return (
    <section className={`${styles.section} ${dmSans.className}`}>
      <h2 className={`${styles.heading} ${poppins.className}`}>
        Stories, Tips &amp; Guides from
        <br />
        Around the World
      </h2>
      <p className={`${styles.subtitle} ${poppins.className}`}>
        Read. Plan. Explore. Travel stories that spark your next journey
      </p>

      <div className={styles.list}>
        {stories.map((story) => (
          <article key={story.image} className={styles.card}>
            <div className={styles.content}>
              <span className={styles.date}>{story.date}</span>

              <h3 className={styles.title}>
                {story.title.map((line) => (
                  <span key={line}>{line} </span>
                ))}
              </h3>

              <p className={styles.text}>
                {story.text.map((line) => (
                  <span key={line}>{line} </span>
                ))}
              </p>

              <a href="#" className={styles.viewMore}>
                View More <ChevronRight size={18} />
              </a>
            </div>

            <div className={styles.imageBox}>
              <Image
                src={story.image}
                alt={story.title.join(" ")}
                fill
                sizes="(max-width: 900px) 100vw, 560px"
                className={styles.image}
              />
              <a href="#" className={styles.button}>
                Visit Our Website <ChevronRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
