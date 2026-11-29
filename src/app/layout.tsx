import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tomas Harensky",
  description: "hrnsky.com represents the work of Tomas Harensky.",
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
