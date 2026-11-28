import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ananditya Zahra | Portofolio",
  description: "Portofolio Ananditya Zahra, siswa SMK Brantas Karangkates calon Junior Web Developer di Kelas Industri UBIG.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col bg-latar text-gray-800`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}