import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VATT AI | Teaching Companion",
  description: "A multilingual AI teaching companion demo for government teachers in Balochistan."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
