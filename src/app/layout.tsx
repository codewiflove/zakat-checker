import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zakat Fitrah Checker 2026 | Malaysia",
  description: "Kira jumlah Zakat Fitrah dengan mudah mengikut negeri dan jenis beras pilihan anda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
