import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zahra",
  description: "Elegance Woven Into Every Thread",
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