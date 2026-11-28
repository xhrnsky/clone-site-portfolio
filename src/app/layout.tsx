import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claudio Guglieri",
  description: "Guglieri.com represents the work of Claudio Guglieri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Browser extensions add attributes to <body> before React hydrates.
          This silences mismatches on this element only, not on its descendants. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
