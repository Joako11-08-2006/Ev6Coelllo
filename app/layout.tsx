import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechSolutions — Gestión de Cursos",
  description: "Sistema web para gestionar cursos tecnológicos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
