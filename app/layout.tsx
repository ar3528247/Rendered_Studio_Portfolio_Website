import type { Metadata } from "next";
import { Hind, Montserrat } from "next/font/google";
import "./globals.css";

const hind = Hind({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Rendered Studio",
  description: "Rendered Studio is a freelance video editing agency for brands, creators, and coaches.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hind.variable} ${montserrat.variable}`}>{children}</body>
    </html>
  );
}
