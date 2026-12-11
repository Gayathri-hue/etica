import { Outfit } from "next/font/google";
import "./globals.css";
import "antd/dist/reset.css";
import OrangeCursor from "./components/OrangeCursor";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "Etica-UI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <OrangeCursor />
        {children}
      </body>
    </html>
  );
}
