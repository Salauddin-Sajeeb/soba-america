import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOBA — Fides Quaerens Intellectum",
  description:
    "International non-profit organization empowering education and leadership.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased transition-colors duration-300">
      <ThemeProvider attribute="class">
        {/* 🔹 Top Navigation (Desktop) */}
        <Navbar />

        {/* 🔹 Page Content */}
        <main className="relative z-10 min-h-[calc(100vh-200px)]">
          {children}
        </main>

        {/* 🔹 Footer */}
        <Footer />

        {/* 🔹 Mobile Bottom Navigation */}
        <div className="block md:hidden">
          <BottomNav />
        </div>
      </ThemeProvider>
    </div>
  );
}
