import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/shared/TopBar";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Assurencej-Home care service lnc. ",
  description: "assurancejhomnecare.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="hidden lg:block">
        <TopBar/>
        </div>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
