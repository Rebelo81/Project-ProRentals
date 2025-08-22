import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pro Rentals - Partner",
  description: "Portal do Parceiro",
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
