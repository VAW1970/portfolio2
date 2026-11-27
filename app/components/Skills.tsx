"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend & Automação",
    tone: "blue",
    icon: "he-i-board",
    skills: ["Python", "Django", "PostgreSQL", "pgvector", "Docker", "Git/GitHub"],
  },
  {
    title: "Web & Frontend",
    tone: "violet",
    icon: "he-i-image",
    skills: ["Next.js", "React", "TypeScript"],
  },
  {
    title: "Inteligência Artificial",
    tone: "ai",
    icon: "he-i-sparkles",
    skills: ["LangChain", "RAG", "PDF Parsing", "Machine Learning", "Streamlit", "Vector DB"],
  },
  {
    title: "Visão Computacional",
    tone: "pink",
    icon: "he-i-eye",
    skills: ["PyTorch", "TensorFlow", "OpenCV"],
  },
];

export default function Skills() {
  return (
    <section className="he-sec">
      <div className="he-head">
        <h2 className="he-h2 mb-4 bg-gradient-to-r from-[#0A2540] via-[#00D4FF] to-[#D6B46A] bg-clip-text text-transparent">
          Habilidades e Tecnologias
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="he-card group hover:border-[#00D4FF] dark:hover:border-[#00D4FF]/50 transition-colors"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--he-tone-bg)] text-[var(--he-tone-fg)] shadow-lg group-hover:scale-110 transition-transform duration-300`} data-tone={category.tone}>
                <svg className="he-i w-6 h-6" aria-hidden="true" focusable="false">
                  <use href={`/he-sprite.svg#${category.icon}`} />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="he-badge px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-[#00D4FF] dark:hover:border-[#00D4FF]/50 hover:text-[#00D4FF] dark:hover:text-[#00D4FF] transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
