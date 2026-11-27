"use client";

import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "Email",
    href: "mailto:valdiraw@yahoo.com.br",
    icon: "he-i-link",
    tone: "accent",
  },
  {
    label: "GitHub",
    href: "https://github.com/VAW1970",
    target: "_blank",
    icon: "he-i-folder",
    tone: "neutral",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/valdir-albino-wallauer-11682376",
    target: "_blank",
    icon: "he-i-user",
    tone: "accent",
  },
];

export default function Header() {
  return (
    <section className="he-sec">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="order-2 md:order-1"
      >
        <div className="he-head">
          <div className="he-head__main">
            <p className="he-label he-faint uppercase tracking-wider mb-2">
              Portfólio Profissional
            </p>
            <h1 className="he-h1 mb-3 bg-gradient-to-r from-[#0A2540] via-[#00D4FF] to-[#D6B46A] bg-clip-text text-transparent">
              Valdir Albino Wallauer
            </h1>
            <p className="he-lead mb-4 text-[#00D4FF]">
              Python • IA • Desenvolvimento Web
            </p>
            <p className="he-text mb-6 leading-relaxed">
              Obrigado por visitar meu portfólio! Sou um profissional em transição para a área de
              Tecnologia, integrando minha trajetória na Química Industrial com novas competências em
              programação, inteligência artificial e desenvolvimento web.
            </p>
          </div>
          <div className="he-head__actions flex flex-wrap gap-3">
            {contactLinks.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.target}
                rel="noopener noreferrer"
                className="he-btn he-btn--soft flex items-center gap-2 px-4 py-3 hover:bg-[#0A2540]/10 dark:hover:bg-[#00D4FF]/10 border border-[#D8E0E3] dark:border-white/10 text-[#142331] dark:text-[#F7F5EF] transition-colors"
              >
                <svg className="he-i w-5 h-5" aria-hidden="true" focusable="false">
                  <use href={`/he-sprite.svg#${contact.icon}`} />
                </svg>
                {contact.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
