import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YONO SBI Net-Banking",
  description: "SBI YONO Digital Engagement Platform - Secure Net Banking",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
