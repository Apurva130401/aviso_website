import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NextTopLoader from "nextjs-toploader";
import GlobalLoader from "@/components/GlobalLoader";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "SyncFlo Aviso | AI Ad Campaign Generator",
  description: "Turn any website link into a launch-ready campaign with Aviso's AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakartaSans.variable} antialiased selection:bg-primary/30 selection:text-white relative overflow-x-hidden`}>
        <NextTopLoader color="#f59e0b" showSpinner={false} />
        <GlobalLoader />
        <SmoothScroll>
          <div className="fixed inset-0 bg-grid z-0 pointer-events-none" />
          <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[120px] rounded-full z-0 pointer-events-none" />
          <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full z-0 pointer-events-none" />

          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
