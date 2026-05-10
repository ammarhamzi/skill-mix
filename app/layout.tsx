import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skill Mix",
  description: "Compose, test, and ship agent skills.",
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
