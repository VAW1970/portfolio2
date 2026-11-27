"use client";

import { motion, Variants } from "framer-motion";

const projects = [
  {
    title: "Extração Contábil",
    meta: "Backend • Django • Em breve",
    status: "producao",
    description:
      "Plataforma de extração de dados e documentos com backend Django, banco PostgreSQL com pgvector e execução em containers Docker.",
    badges: ["Python", "Django", "PostgreSQL", "pgvector", "Docker"],
    tone: "blue",
    icon: "he-i-file",
    thumb: (
      <svg className="w-full h-full" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <path d="M9 8h6M9 12h6M9 16h6" />
        <circle cx="19" cy="6" r="1.5" fill="currentColor" />
      </svg>
    ),
    links: [
      { label: "Em breve", url: "https://extracao3.vercel.app/", disabled: true },
    ],
  },
  {
    title: "Gerenciamento de Reagentes Químicos",
    meta: "Backend • Django • Produção",
    status: "ativo",
    description:
      "Aplicação completa para controle de reagentes químicos com autenticação, gestão de estoque, controle de validade e sistema de alertas automáticos.",
    badges: ["Python", "Django", "PostgreSQL", "Next.js", "Autenticação"],
    tone: "accent",
    icon: "he-i-target",
    thumb: (
      <svg className="w-full h-full" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M7 4h8l2 8H5z" />
        <rect x="9" y="12" width="6" height="8" rx="1" />
        <path d="M8 8h8M9 14h1M14 14h1M11 10h1M13 10h1" />
        <path d="M12 8v4" strokeWidth="2" />
      </svg>
    ),
    links: [
      { label: "Ver Aplicação", url: "https://vaw.pythonanywhere.com/" },
    ],
  },
  {
    title: "IA — Identificação de Vidrarias de Laboratório",
    meta: "IA • Visão Computacional • Produção",
    status: "ativo",
    description:
      "Sistema de visão computacional que utiliza redes neurais convolucionais para classificar automaticamente vidrarias de laboratório a partir de imagens. Interface intuitiva via Streamlit.",
    badges: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Streamlit", "Visão Computacional"],
    tone: "pink",
    icon: "he-i-eye",
    thumb: (
      <svg className="w-full h-full" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="8" y="4" width="8" height="14" rx="1" />
        <path d="M8 4h8M8 16h8M7 8h1M16 8h1M7 12h1M16 12h1" />
        <circle cx="12" cy="10" r="2.5" fill="currentColor" />
        <path d="M16 14L19 17" strokeWidth="2" />
        <circle cx="18" cy="17" r="1" fill="currentColor" />
      </svg>
    ),
    links: [
      { label: "Ver Aplicação", url: "https://labglassware.streamlit.app/" },
    ],
  },
  {
    title: "IA com RAG — Assistente para Artigos Científicos",
    meta: "IA • RAG • Produção",
    status: "ativo",
    description:
      "Assistente inteligente baseado em RAG (Retrieval-Augmented Generation) que processa PDFs de artigos científicos, extraindo conteúdo e respondendo perguntas contextualizadas com base no documento.",
    badges: ["Python", "LangChain", "TypeScript", "RAG", "Vector DB", "PDF Parsing"],
    tone: "ai",
    icon: "he-i-sparkles",
    thumb: (
      <svg className="w-full h-full" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="4" y="3" width="12" height="18" rx="1" />
        <path d="M8 8h5M8 12h4M8 16h6M4 20h16" />
        <circle cx="18" cy="7" r="1.2" fill="currentColor" />
        <circle cx="20" cy="10" r="0.8" fill="currentColor" />
        <circle cx="18" cy="13" r="1.2" fill="currentColor" />
        <path d="M18 7L20 10M18 13L20 10" strokeWidth="1.5" />
      </svg>
    ),
    links: [
      { label: "Ver Assistente", url: "https://vawarticles3.vercel.app" },
    ],
  },
];

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Projects() {
  return (
    <section className="he-sec">
      <div className="he-head">
        <h2 className="he-h2 mb-4 bg-gradient-to-r from-[#0A2540] via-[#00D4FF] to-[#D6B46A] bg-clip-text text-transparent">
          Projetos em Destaque
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="he-card group hover:border-[#00D4FF] dark:hover:border-[#00D4FF]/50 transition-colors"
          >
            <div className="he-card__thumb" data-tone={project.tone}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[var(--he-tone-bg)] text-[var(--he-tone-fg)] shadow-lg mb-2">
                {project.thumb}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--he-tone-fg)]">
                  {project.meta.split(" • ")[0]}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    project.status === "ativo"
                      ? "bg-[#0A2540]/10 text-[#00D4FF] border border-[#00D4FF]/30"
                      : "bg-[#D6B46A]/10 text-[#D6B46A] border border-[#D6B46A]/30"
                  }`}
                >
                  {project.status === "ativo" ? "Produção" : "Em breve"}
                </span>
              </div>
            </div>

            <div className="he-card__body">
              <h3 className="he-card__title">{project.title}</h3>
              <p className="text-sm text-[#4B6170] dark:text-[#B9C6D0] mb-4">{project.meta}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.badges.map((badge) => (
                  <span
                    key={badge}
                    className="he-badge px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-[#00D4FF] dark:hover:border-[#00D4FF]/50 hover:text-[#00D4FF] dark:hover:text-[#00D4FF] transition-colors cursor-default"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="he-card__foot flex flex-wrap gap-3 mt-auto">
              {project.links.map((link) => (
                ('disabled' in link && link.disabled) ? (
                  <button
                    key={link.url}
                    disabled
                    className="he-btn he-btn--ghost flex items-center gap-2 px-4 py-3 text-sm font-medium cursor-not-allowed opacity-50"
                  >
                    <svg className="he-i w-4 h-4" aria-hidden="true" focusable="false">
                      <use href="/he-sprite.svg#he-i-external" />
                    </svg>
                    {link.label}
                  </button>
                ) : (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`he-btn he-btn--soft flex items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-[#0A2540]/10 dark:hover:bg-[#00D4FF]/10 border border-[#D8E0E3] dark:border-white/10 text-[#142331] dark:text-[#F7F5EF] transition-colors`}
                  >
                    <svg className="he-i w-4 h-4" aria-hidden="true" focusable="false">
                      <use href="/he-sprite.svg#he-i-external" />
                    </svg>
                    {link.label}
                  </a>
                )
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
