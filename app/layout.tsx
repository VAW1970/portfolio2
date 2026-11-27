// app/layout.tsx
import "./globals.css";
import Providers from "./providers";
import type { ReactNode } from "react";

export const metadata = {
  title: "Valdir Albino Wallauer | Python & Desenvolvimento Web",
  description:
    "Portfólio profissional de Valdir Albino Wallauer - Especialista em Python, Inteligência Artificial e Desenvolvimento Web. Transição de carreira integrando Química Industrial com tecnologia.",
  keywords: [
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
    title: "Valdir Albino Wallauer | Python & Desenvolvimento Web",
    description:
      "Portfólio profissional de Python, IA e Desenvolvimento Web",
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
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var e=document.documentElement;if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){e.setAttribute('data-he-theme','dark');e.style.colorScheme='dark'}var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){e.setAttribute('data-he-theme','dark');e.style.colorScheme='dark'}})()`,
          }}
        />
      </head>
      <body className="antialiased">
        {/* Sprite de ícones do hedesign (mesma origem, sem CORS) */}
        <svg style={{ display: "none" }}>
          <use href="/he-sprite.svg#he-i-arrow_right" />
          <use href="/he-sprite.svg#he-i-external" />
          <use href="/he-sprite.svg#he-i-folder" />
          <use href="/he-sprite.svg#he-i-image" />
          <use href="/he-sprite.svg#he-i-file" />
          <use href="/he-sprite.svg#he-i-link" />
          <use href="/he-sprite.svg#he-i-check" />
          <use href="/he-sprite.svg#he-i-chevron_right" />
          <use href="/he-sprite.svg#he-i-sparkles" />
          <use href="/he-sprite.svg#he-i-bulb" />
          <use href="/he-sprite.svg#he-i-board" />
          <use href="/he-sprite.svg#he-i-grid" />
          <use href="/he-sprite.svg#he-i-library" />
          <use href="/he-sprite.svg#he-i-comment" />
          <use href="/he-sprite.svg#he-i-video" />
          <use href="/he-sprite.svg#he-i-mic" />
          <use href="/he-sprite.svg#he-i-help" />
          <use href="/he-sprite.svg#he-i-clock" />
          <use href="/he-sprite.svg#he-i-user" />
          <use href="/he-sprite.svg#he-i-target" />
          <use href="/he-sprite.svg#he-i-camera" />
        </svg>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}