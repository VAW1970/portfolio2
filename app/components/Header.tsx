"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const contactLinks = [
  {
    label: "Email",
    href: "mailto:valdiraw@yahoo.com.br",
    gradient: "from-[#0A2540] to-[#00D4FF]",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/VAW1970",
    target: "_blank",
    gradient: "from-[#142331] to-[#587084]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/valdir-albino-wallauer-11682376",
    target: "_blank",
    gradient: "from-[#0A2540] to-[#00D4FF]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Header() {
  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="order-2 md:order-1"
      >
        <p className="text-sm font-medium text-[#00D4FF] mb-2 uppercase tracking-wider">
          Portfólio Profissional
        </p>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight bg-gradient-to-r from-[#0A2540] via-[#00D4FF] to-[#D6B46A] bg-clip-text text-transparent">
          Valdir Albino Wallauer
        </h1>

        <p className="text-lg sm:text-xl text-[#00D4FF] mb-6 font-light">
          Python • IA • Desenvolvimento Web
        </p>

        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          Obrigado por visitar meu portfólio! Sou um profissional em transição para a área de Tecnologia,{" "}
          integrando minha trajetória na Química Industrial com novas competências em programação, inteligência artificial e desenvolvimento web.
        </p>

        <div className="flex flex-wrap gap-3">
          {contactLinks.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.target}
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-105"
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${contact.gradient} text-white group-hover:scale-110 transition-transform`}>
                {contact.icon}
              </div>
              {contact.label}
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="order-1 md:order-2 flex justify-center md:justify-end"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540]/30 to-[#00D4FF]/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540]/20 to-[#00D4FF]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 delay-100" />
          <Image
            src="/VAW.jpeg"
            alt="Valdir Albino Wallauer"
            width={280}
            height={360}
            className="relative rounded-3xl shadow-2xl object-cover ring-4 ring-white/20 dark:ring-white/10 group-hover:scale-[1.02] transition-transform duration-500"
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}
