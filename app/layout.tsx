import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My wife and I had 40,000 screenshots.",
  description:
    "One shared library for iPhone couples and new parents. Save through the Share Sheet. Find by the text inside.",
  openGraph: {
    title: "My wife and I had 40,000 screenshots.",
    description:
      "One shared library for iPhone couples and new parents. Save through the Share Sheet. Find by the text inside.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
