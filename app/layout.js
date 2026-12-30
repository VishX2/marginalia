import { Cormorant_Garamond, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata = {
  title: {
    default: "Marginalia",
    template: "%s | Marginalia",
  },
  description: "Biblical stories explored through science, meaning and mystery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${newsreader.variable}`}>
      <body className="bg-void text-ivory font-body antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}