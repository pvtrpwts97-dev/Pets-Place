import type { Metadata } from "next";
import { Bitter, Inter, IBM_Plex_Mono } from "next/font/google";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pet's Place",
  description:
    "A community marketplace for animals: adoption listings, lost & found, and fundraisers for vet bills.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${bitter.variable} ${inter.variable} ${plexMono.variable} font-body`}
      >
        <NavBar />
        <main className="mx-auto min-h-[calc(100vh-64px)] max-w-6xl px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
