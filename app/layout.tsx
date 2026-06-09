import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hossain Mahmud Arafat Ullah — Strategic Communications & Research",
  description:
    "Corporate Communications & Research Professional. Transforming complex business, policy, and sustainability issues into narratives that build trust and drive impact.",
  keywords: ["corporate communications", "PR", "reputation management", "media relations", "Bangladesh"],
  openGraph: {
    title: "Hossain Mahmud Arafat Ullah",
    description: "Strategic Communications & Research Professional",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
