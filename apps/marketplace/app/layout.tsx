import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pro Rentals - Marketplace",
  description: "Sistema de gestão de locações",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
