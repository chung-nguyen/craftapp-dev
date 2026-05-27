import type { Metadata } from "next";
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
        {children}
      </body>
    </html>
  );
}
