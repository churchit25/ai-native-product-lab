import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "{{PROJECT_DISPLAY_NAME_CODE}}",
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
