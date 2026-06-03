import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kettle & Co. Cafe | Artisan Coffee & Pastries",
  description:
    "Where every cup tells a story. Handcrafted coffee, artisan pastries, and a warm space to call your own.",
  keywords: [
    "Kettle & Co",
    "Cafe",
    "Coffee",
    "Artisan",
    "Pastries",
    "Latte Art",
    "Espresso",
  ],
  authors: [{ name: "Kettle & Co. Cafe" }],
  icons: {
    icon: "/kettle-and-co/logo-cafe.png",
  },
  openGraph: {
    title: "Kettle & Co. Cafe | Artisan Coffee & Pastries",
    description:
      "Where every cup tells a story. Handcrafted coffee, artisan pastries, and a warm space to call your own.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
