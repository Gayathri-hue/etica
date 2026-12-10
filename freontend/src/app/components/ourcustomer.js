import Image from "next/image";
import { Poppins, Inter } from "next/font/google";
import styles from "./ourcustomer.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "600"] });

// public/images/person1.jpg ... person6.jpg
const rows = [
  [
    {
      name: "Rajesh K",
      image: "/images/person1.jpg",
      line1: "“Our trip to Bali felt completely stress-",
      line2: 'free!"',
    },
    {
      name: "Merlin",
      image: "/images/person2.jpg",
      line1: "“I booked the Swiss Alps Adventure",
      line2: "and it was breathtaking”",
    },
    {
      name: "Emily T",
      image: "/images/person3.jpg",
      line1: "“I felt truly immersed. Would definitely",
      line2: 'travel with this agency again."',
    },
  ],
  [
    {
      name: "Sunil R",
      image: "/images/person4.jpg",
      line1: "“Our family trip to Thailand was a blast",
      line2: "safe, fun, and full of memories”",
    },
    {
      name: "John Samuel",
      image: "/images/person5.jpg",
      line1: "“Top-notch service and great value.",
      line2: "Unforgettable days”",
    },
    {
      name: "Mariya",
      image: "/images/person1.jpg",
      line1: "We stayed in a gorgeous Maldives villa",
      line2: 'without a plan it ourselves."',
    },
  ],
];

export default function OurCustomer() {
  return (
    <section className={`${styles.section} ${inter.className}`}>
      <h2 className={`${styles.title} ${poppins.className}`}>
        Our Happy <span>Customers</span>
        <br />
        Around The World
      </h2>

      <p className={`${styles.subtitle} ${poppins.className}`}>
        Real stories. Genuine smiles. Unforgettable journeys
      </p>

      <div className={styles.reviews}>
        {rows.map((row, index) => (
          <div key={index} className={styles.row}>
            {row.map((item) => (
              <div key={item.name} className={styles.card}>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={60}
                  height={60}
                  className={styles.avatar}
                />
                <p className={styles.text}>
                  {item.line1} <br />
                  {item.line2}
                  <strong>{item.name}</strong>
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <a href="#" className={styles.readAll}>
        Read All 2,654 Reviews
      </a>
    </section>
  );
}
