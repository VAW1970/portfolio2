"use client";

import { motion, Variants } from "framer-motion";

const projects = [
  {
    title: "Gerenciamento de Reagentes Químicos",
    description:
      "Aplicação completa para controle de reagentes químicos com autenticação, gestão de estoque, controle de validade e sistema de alertas automáticos. Desenvolvido em duas versões demonstrando evolução tecnológica.",
    badges: ["Python", "Django", "SQLite", "TypeScript", "Next.js", "Autenticação"],
    links: [
      { label: "Versão Python", url: "https://vaw.pythonanywhere.com/", icon: "🐍" },
      { label: "Versão TypeScript", url: "https://chemstore2.vercel.app/", icon: "⚡" },
    ],
    gradient: "from-emerald-500 to-teal-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "IA — Identificação de Vidrarias de Laboratório",
    description:
      "Sistema de visão computacional que utiliza redes neurais convolucionais para classificar automaticamente vidrarias de laboratório a partir de imagens. Interface intuitiva via Streamlit.",
    badges: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Streamlit", "Visão Computacional"],
    links: [
      { label: "Ver Aplicação", url: "https://labglassware.streamlit.app/", icon: "🚀" },
    ],
    gradient: "from-violet-500 to-purple-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: "IA com RAG — Assistente para Artigos Científicos",
    description:
      "Assistente inteligente baseado em RAG (Retrieval-Augmented Generation) que processa PDFs de artigos científicos, extraindo conteúdo e respondendo perguntas contextualizadas com base no documento.",
    badges: ["Python", "LangChain", "TypeScript", "RAG", "Vector DB", "PDF Parsing"],
    links: [
      { label: "Ver Assistente", url: "https://vawarticles3.vercel.app", icon: "📖" },
    ],
    gradient: "from-blue-500 to-indigo-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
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
        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
          Projetos em Destaque
        </span>
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-default"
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
                  className={`group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r ${project.gradient} text-white text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105`}
                >
                  <span className="group-hover/btn:rotate-12 transition-transform">{link.icon}</span>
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