import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roastly - AI Roast Me Platform",
  description:
    "A social AI platform for playful roasts, ratings, vibe tags, and community feedback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
