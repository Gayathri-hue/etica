import { Outfit } from "next/font/google";
import "./globals.css";
import "antd/dist/reset.css";

// import Providers from "./providers.js";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "Solar Panel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
