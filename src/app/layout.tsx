import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalo Filters Dashboard",
  description:
    "Car filter manufacturer dashboard - manage filters and equipment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
