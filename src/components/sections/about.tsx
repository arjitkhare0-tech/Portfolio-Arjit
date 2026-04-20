"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I'm a passionate B.Tech student specializing in AI & Data Science, with a strong foundation in building intelligent, scalable solutions. My journey combines the power of artificial intelligence with modern web development to create applications that solve real-world problems.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
            With expertise in the MERN stack and hands-on experience in AI/ML technologies, I enjoy tackling complex challenges and turning ideas into reality. Whether it's developing sophisticated AI models or crafting responsive web applications, I'm driven by curiosity and a commitment to excellence.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
            I believe in continuous learning and staying at the forefront of technology trends, always seeking opportunities to innovate and make a meaningful impact through code.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
