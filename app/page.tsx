"use client";

import { motion } from "framer-motion";
import { useContext } from "react";
import { ThemeContext } from "./providers";

import Header from "./components/Header";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-end mb-8"
        >
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 hover:scale-105"
            style={{
              background: theme === "light" ? "#171717" : "#fafafa",
              color: theme === "light" ? "#fafafa" : "#171717",
              borderColor: theme === "light" ? "#e5e5e5" : "#262626",
            }}
          >
            {theme === "light" ? "🌙" : "☀️"}
            <span className="text-sm font-medium hidden sm:inline">
              {theme === "light" ? "Modo Escuro" : "Modo Claro"}
            </span>
          </button>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Header />
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="py-16 sm:py-24"
        >
          <Skills />
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="py-16 sm:py-24"
        >
          <Projects />
        </motion.section>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Footer />
        </motion.footer>
      </div>
    </main>
  );
}