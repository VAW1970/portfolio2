"use client";

import { motion, Variants } from "framer-motion";

const flaskIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M7 4h8a1 1 0 011 1v12a1 1 0 01-1 1H7a1 1 0 01-1-1V5a1 1 0 011-1Z" />
    <path d="M7 10h8M9 6h4M9 14h4" />
  </svg>
);

const glasswareIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="12" cy="13" r="6" />
    <path d="M12 7V6M6 13h1M18 13h1M9 16L12 19L15 16" />
  </svg>
);

const ragIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <rect x="5" y="3" width="10" height="18" rx="1" />
    <path d="M9 8h4M9 12h4M9 16h3M5 20h14" />
    <circle cx="8" cy="10" r="1" fill="currentColor" />
    <circle cx="14" cy="14" r="1" fill="currentColor" />
    <path d="M8 10L14 14" strokeWidth={1.5} />
  </svg>
);

const extractIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
    <rect x="5" y="3" width="10" height="18" rx="1" />
    <path d="M9 8h6M9 12h6M9 16h6" />
    <path d="M12 6V14M9 11L12 14L15 11" />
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
    title: "Extração2",
    description:
      "Plataforma de extração de dados e documentos com backend Django, banco PostgreSQL com pgvector e execução em containers Docker (gunicorn + WhiteNoise) no home server. Estrutura informações não estruturadas e disponibiliza a aplicação via Vercel.",
    badges: ["Python", "Django", "PostgreSQL", "pgvector", "Docker"],
    links: [
      { label: "Ver Aplicação", url: "https://extracao2.vercel.app/", icon: linkOutIcon },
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
          { label: "Ver Aplicação", url: "https://vaw.pythonanywhere.com/", icon: pythonIcon },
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

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
