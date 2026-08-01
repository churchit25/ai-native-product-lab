import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Product Lab",
  description: "Launch and review Product Lab experiments and prototypes.",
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
