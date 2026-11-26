import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/700.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import Provide from "./provider";

export const metadata: Metadata = {
  title: "Montero | Hygiene & Cleaning Consulting + Cleaning Products",
  description:
    "Montero provides cleaning and hygiene consulting, audits, and staff training for industrial, institutional, hospitality, and domestic clients, alongside a curated retail catalog of professional-grade cleaning products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-background antialiased">
        <div className="relative flex min-h-dvh flex-col bg-background">
          <Provide>
            <Header />
            <main className="flex-1 flex flex-col items-center">
              {children}
            </main>
            <Footer />
          </Provide>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
