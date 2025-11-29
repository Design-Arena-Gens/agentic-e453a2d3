import type { Metadata } from "next";
import { Playfair_Display, Space_Mono } from "next/font/google";
import "./globals.css";

const roslindale = Playfair_Display({
  variable: "--font-roslin",
  subsets: ["latin"],
  display: "swap",
});

const mono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kiran Tea — Main Character Energy in a Cup",
  description:
    "Premium Darjeeling tea curated for Gen Z tastemakers. The Kiran Tea drop brings glassy visuals, neo-brutal vibes, and pure leaves — no dust, no fillers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roslindale.variable} ${mono.variable} font-code antialiased bg-ink text-acid`}
      >
        {children}
      </body>
    </html>
  );
}
