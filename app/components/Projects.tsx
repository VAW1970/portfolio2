"use client";

import { motion, Variants } from "framer-motion";

const flaskIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M7 4h8l2 8H5z" />
    <path d="M7 4h8M7 12h8M5 8h1M18 8h1" />
    <path d="M12 8v4" strokeWidth="2" />
    <circle cx="12" cy="10" r="0.7" fill="currentColor" />
    <circle cx="10" cy="12" r="0.5" fill="currentColor" />
    <circle cx="14" cy="12" r="0.5" fill="currentColor" />
  </svg>
);

const glasswareIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <rect x="8" y="4" width="8" height="14" rx="1" />
    <path d="M8 4h8M8 16h8M7 8h1M16 8h1M7 12h1M16 12h1" />
    <circle cx="12" cy="10" r="2.5" fill="currentColor" />
    <circle cx="12" cy="10" r="4.5" />
    <path d="M16 14L19 17" strokeWidth="2" />
  </svg>
);

const ragIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <rect x="4" y="3" width="12" height="18" rx="1" />
    <path d="M8 8h5M8 12h4M8 16h6M4 20h16" />
    <circle cx="18" cy="7" r="1.2" fill="currentColor" />
    <circle cx="20" cy="10" r="0.8" fill="currentColor" />
    <circle cx="18" cy="13" r="1.2" fill="currentColor" />
    <path d="M18 7L20 10M18 13L20 10" strokeWidth="1.5" />
  </svg>
);

const extractIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <rect x="4" y="3" width="12" height="18" rx="1" />
    <path d="M8 8h5M8 12h4M8 16h6M4 20h16" />
    <circle cx="19" cy="6" r="1.5" fill="currentColor" />
    <path d="M19 6L21 4M19 6L21 8M16 6L14 4M16 6L14 8" />
  </svg>
);

const pythonIcon = (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 9c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3ZM5 5l7 7M19 5l-7 7" />
  </svg>
);

const linkOutIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const projects = [
  {
    title: "Extração Contábil",
    description:
      "Plataforma de extração de dados e documentos com backend Django, banco PostgreSQL com pgvector e execução em containers Docker.",
    badges: ["Python", "Django", "PostgreSQL", "pgvector", "Docker"],
    links: [
      { label: "Em breve", url: "https://extracao3.vercel.app/", icon: linkOutIcon, disabled: true },
    ],
    gradient: "from-[#00D4FF] to-[#D6B46A]",
    icon: extractIcon,
  },
  {
    title: "Gerenciamento de Reagentes Químicos",
    description:
      "Aplicação completa para controle de reagentes químicos com autenticação, gestão de estoque, controle de validade e sistema de alertas automáticos.",
    badges: ["Python", "Django", "SQLite", "Next.js", "Autenticação"],
    links: [
      { label: "Ver Aplicação", url: "https://vaw.pythonanywhere.com/", icon: linkOutIcon },
    ],
    gradient: "from-[#0A2540] to-[#00D4FF]",
    icon: flaskIcon,
  },
  {
    title: "IA — Identificação de Vidrarias de Laboratório",
    description:
      "Sistema de visão computacional que utiliza redes neurais convolucionais para classificar automaticamente vidrarias de laboratório a partir de imagens. Interface intuitiva via Streamlit.",
    badges: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Streamlit", "Visão Computacional"],
    links: [
      { label: "Ver Aplicação", url: "https://labglassware.streamlit.app/", icon: linkOutIcon },
    ],
    gradient: "from-[#19D3C5] to-[#0A2540]",
    icon: glasswareIcon,
  },
  {
    title: "IA com RAG — Assistente para Artigos Científicos",
    description:
      "Assistente inteligente baseado em RAG (Retrieval-Augmented Generation) que processa PDFs de artigos científicos, extraindo conteúdo e respondendo perguntas contextualizadas com base no documento.",
    badges: ["Python", "LangChain", "TypeScript", "RAG", "Vector DB", "PDF Parsing"],
    links: [
      { label: "Ver Assistente", url: "https://vawarticles3.vercel.app", icon: linkOutIcon },
    ],
    gradient: "from-[#0A2540] to-[#D6B46A]",
    icon: ragIcon,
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
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="section-title"
      >
        <span className="bg-gradient-to-r from-[#0A2540] via-[#00D4FF] to-[#D6B46A] bg-clip-text text-transparent">
          Projetos em Destaque
        </span>
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="group card rounded-2xl p-6 flex flex-col h-full relative overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.gradient}`} />
            <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${project.gradient} opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity`} />

            <div className="flex items-start gap-4 mb-4">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                {project.icon}
              </div>
              <h3 className="text-xl font-semibold flex-1 break-words">
                {project.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-[#00D4FF] dark:hover:border-[#00D4FF]/50 hover:text-[#00D4FF] dark:hover:text-[#00D4FF] transition-colors cursor-default"
                >
                  {badge}
                </span>
              ))}
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3 mt-auto">
              {project.links.map((link) => (
                ('disabled' in link && link.disabled) ? (
                  <button
                    key={link.url}
                    disabled
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-sm font-medium cursor-not-allowed opacity-50 transition-all"
                  >
                    {link.icon} {link.label}
                  </button>
                ) : (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r ${project.gradient} text-white text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#00D4FF]/30 hover:scale-105`}
                  >
                    {link.icon}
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
