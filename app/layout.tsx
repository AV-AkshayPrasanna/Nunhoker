import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nunhoker – Long reads, folded down",
  description: "Paste a long read and get the sentences that carry the argument, highlighted and ready to copy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}