// app/layout.tsx
import "./globals.css";
import Providers from "./providers";
import type { ReactNode } from "react";

export const metadata = {
  title: "Valdir Albino Wallauer | Data Science & Desenvolvimento Web",
  description:
    "Portfólio profissional de Valdir Albino Wallauer - Especialista em Data Science, Inteligência Artificial e Desenvolvimento Web. Transição de carreira integrando Química Industrial com tecnologia.",
  keywords: [
    "Data Science",
    "Inteligência Artificial",
    "Python",
    "TypeScript",
    "Next.js",
    "React",
    "Machine Learning",
    "RAG",
    "Visão Computacional",
    "Portfólio",
  ].join(", "),
  authors: [{ name: "Valdir Albino Wallauer" }],
  openGraph: {
    title: "Valdir Albino Wallauer | Data Science & Desenvolvimento Web",
    description:
      "Portfólio profissional de Data Science, IA e Desenvolvimento Web",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0A2540" />
      </head>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}