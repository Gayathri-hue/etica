import { Poppins } from "next/font/google";
import Hero from "./components/Hero";
import WhoWeAre from "./components/WhoWeAre";
import TrendingDestinations from "./components/TrendingDestinations";
import Adventure from "./components/Adventure";
import Deals from "./components/Deals";
import WhyTravel from "./components/WhyTravel";
import { getDestinations } from "./services/destinations";
import styles from "./home.module.css";
import OurCustomer from "./components/ourcustomer";
import Stories from "./components/Stories";
import Footer from "./components/Footer";
import PopularPackages from "./components/PopularPackages";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default async function HomePage() {
  const destinations = await getDestinations();

  return (
    <main className={`${styles.page} ${poppins.className}`}>
      <Hero />
      <WhoWeAre />
      <TrendingDestinations items={destinations} />
      <Adventure />
      <Deals />
      <WhyTravel />
      <PopularPackages />
      <OurCustomer />
      <Stories />
      <Footer />
    </main>
  );
}
