import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christian YouTube AI Agents",
  description: "Bilingual Bible research and systematic theology workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
