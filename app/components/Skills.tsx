"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend & Automação",
    gradient: "from-[#0A2540] to-[#00D4FF]",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <rect x="7" y="8" width="10" height="14" rx="1" />
        <ellipse cx="12" cy="8" rx="6" ry="3" fill="currentColor" />
      </svg>
    ),
    skills: ["Python", "Django", "SQLite", "ETL & Dados", "Git/GitHub"],
  },
  {
    title: "Web & Frontend",
    gradient: "from-[#00D4FF] to-[#D6B46A]",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <rect x="6" y="6" width="12" height="3" rx="0.5" />
        <path d="M8 10L12 8L16 10M8 14L12 16L16 14" />
      </svg>
    ),
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Autenticação"],
  },
  {
    title: "Inteligência Artificial",
    gradient: "from-[#0A2540] to-[#D6B46A]",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        <circle cx="5" cy="5" r="1" fill="currentColor" />
        <circle cx="19" cy="5" r="1" fill="currentColor" />
        <circle cx="5" cy="19" r="1" fill="currentColor" />
        <circle cx="19" cy="19" r="1" fill="currentColor" />
        <path d="M5 5L12 12M19 5L12 12M5 19L12 12M19 19L12 12" strokeWidth={1.5} />
      </svg>
    ),
    skills: ["LangChain", "RAG", "PDF Parsing", "Machine Learning"],
  },
  {
    title: "Visão Computacional",
    gradient: "from-[#19D3C5] to-[#0A2540]",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
        <ellipse cx="12" cy="12" rx="8" ry="6" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <path d="M4 12Q12 6 20 12" strokeWidth={1.5} />
      </svg>
    ),
    skills: ["PyTorch", "TensorFlow", "OpenCV", "Streamlit", "Visão Computacional"],
  },
];

export default function Skills() {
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
          Habilidades e Tecnologias
        </span>
      </motion.h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group card rounded-2xl p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0A2540]/20 via-[#00D4FF]/20 to-[#D6B46A]/20 opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity" />

            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              {category.icon}
            </div>

            <h3 className="text-lg font-semibold mb-4">{category.title}</h3>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-[#00D4FF] dark:hover:border-[#00D4FF]/50 hover:text-[#00D4FF] dark:hover:text-[#00D4FF] transition-colors cursor-default"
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
