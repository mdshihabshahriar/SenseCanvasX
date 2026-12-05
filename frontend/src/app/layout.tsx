import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SenseCanvas X — Education Without Barriers",
  description:
    "One lesson. Every learner. Inclusive AI-powered learning companion converting textbooks and graphs into Bangla explanations, sound graphs, haptics, and adaptive layouts.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D9488",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main lesson content
        </a>
        {children}
      </body>
    </html>
  );
}
