import type { Metadata } from "next";
import { Inter, Russo_One } from "next/font/google"; // Tuo molemmat
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const russoOne = Russo_One({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-russo" // Tämä on tärkeä muuttuja
});

export const metadata: Metadata = {
  title: "Stats House",
  description: "Modernit dataratkaisut",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fi">
      {/* Lisätään molemmat fontti-muuttujat bodyyn */}
      <body className={`${inter.variable} ${russoOne.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}