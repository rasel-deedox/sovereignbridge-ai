import type { Metadata } from "next";
import "./globals.css";
import { SovereignProvider } from "@/components/SovereignContext";

export const metadata: Metadata = {
  title: "SovereignBridge Legal AI — Zero-RFE Immigration Workflows",
  description:
    "AI Immigration Case Workflow System for NYC immigration attorneys and multilingual clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <SovereignProvider>{children}</SovereignProvider>
      </body>
    </html>
  );
}
