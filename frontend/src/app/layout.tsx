import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Espresso Tuner",
  description: "Espresso Dial-In Engine & Extraction Optimizer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-neutral-900 text-neutral-100 min-h-screen antialiased`}>
        <Providers>
          <Navigation />
          <main className="container mx-auto px-4 py-8 max-w-4xl">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
