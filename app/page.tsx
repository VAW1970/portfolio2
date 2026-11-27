"use client";

import { motion } from "framer-motion";

import Header from "./components/Header";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header sozinho no topo */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 lg:mb-16"
        >
          <Header />
        </motion.section>

        {/* Foto + Habilidades lado a lado, abaixo do header */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-1 min-w-0"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540]/30 to-[#00D4FF]/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540]/20 to-[#00D4FF]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 delay-100" />
              <img
                src="/VAW.jpeg"
                alt="Valdir Albino Wallauer"
                width={280}
                height={360}
                className="relative rounded-3xl shadow-2xl object-cover ring-4 ring-white/20 dark:ring-white/10 group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="order-2 lg:order-2 min-w-0"
          >
            <Skills />
          </motion.div>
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
