import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "A simple product inventory dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
