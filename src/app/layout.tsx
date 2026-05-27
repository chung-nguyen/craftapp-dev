import type { Metadata } from "next";
import { Footer } from "@/components/Common/Footer";
import { Header } from "@/components/Common/Header";
import { HayperStyles } from "@/components/HayperStyles";
import "./globals.css";

export const metadata: Metadata = {
  title: "Craft App",
  description: "Hayper creative one-page template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <HayperStyles />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
