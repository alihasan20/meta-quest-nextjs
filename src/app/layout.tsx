import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Meta Quest Family",
  description: "Virtual reality for the whole family",
  icons: {
    // Yeh naya transparent SVG link hai
    icon: "https://api.iconify.design/simple-icons:meta.svg?color=%230064E0",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}