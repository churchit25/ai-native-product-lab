import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Household Financial Tradeoffs",
  description: "A Product Lab validation prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
