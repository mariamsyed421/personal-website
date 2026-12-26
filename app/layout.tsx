import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
// import Cursor from "./components/Cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mariam Syed",
  description: "Mariam Syed",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#f7f8fa]">
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-slate-200/40 blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[450px] h-[450px] rounded-full bg-white/70 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] rounded-full bg-slate-100/60 blur-3xl" />
          <div className="absolute inset-0 bg-grid" />
        </div>
        {/* <Cursor /> */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}