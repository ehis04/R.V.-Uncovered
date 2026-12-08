import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "R.V. Uncovered | Football, with context",
  description:
    "A clearer view of football performance, grounded in match context and transparent methods.",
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
