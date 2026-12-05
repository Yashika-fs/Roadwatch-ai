import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AssessmentProvider } from "@/context/AssessmentContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RoadWatch AI - Intelligent Road Infrastructure Assessment Platform",
  description:
    "Intelligent road condition monitoring, AI damage detection, road health scoring, and infrastructure analytics for municipal road maintenance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#F8FAFC] text-infra-slate font-sans antialiased min-h-screen">
        <AssessmentProvider>{children}</AssessmentProvider>
      </body>
    </html>
  );
}
