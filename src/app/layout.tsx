import type { Metadata } from "next";
import type { ReactNode } from "react";
import { websiteContent } from "@/data/website-content";
import "./globals.css";

export const metadata: Metadata = {
  title: websiteContent.brand.name,
  description: websiteContent.home.introduction,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
