"use client";

import Header from "@/components/Header/navbar";
import Footer from "@/components/Footer/index";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }) {
  return (
    <div className="flex flex-col w-full">
      <Header />
      {children}
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}
