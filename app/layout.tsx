import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PartyPass | Find your people. Get approved. Make memories.",
  description:
    "PartyPass is a modern social party discovery and guest-approval platform for hosts and guests.",
  openGraph: {
    title: "PartyPass",
    description: "Find your people. Get approved. Make memories.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#070b17] text-white">{children}</body>
    </html>
  );
}
