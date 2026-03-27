import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/authContext";
import NextTopLoader from "nextjs-toploader";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "Trung tâm Đào tạo theo Nhu cầu xã hội",
  description: "Trung tâm Đào tạo theo Nhu cầu xã hội Phenikaa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex `}>
        <NextTopLoader showSpinner={false} />
        <AuthProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <div className="w-screen">{children}</div>
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
