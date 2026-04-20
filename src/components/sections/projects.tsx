"use client";

import { motion } from "framer-motion";
import { Code, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI Resume Intelligence Suite",
    description: "An advanced LLM-powered resume analyzer with RAG implementation and FAISS embeddings. Features intelligent chatbot for resume queries and comprehensive analysis capabilities.",
    techStack: ["Python", "LLMs", "RAG", "FAISS", "FastAPI", "React"],
    githubUrl: "https://github.com/",
    featured: true,
  },
  {
    title: "FlowShield - Deep Packet Inspection Engine",
    description: "High-performance C++ multi-threaded network analyzer utilizing SNI extraction for advanced traffic monitoring and security analysis.",
    techStack: ["C++", "Multi-threading", "Network Programming", "SNI"],
    githubUrl: "https://github.com/",
    featured: true,
  },
  {
    title: "Vision Traffic - AI Traffic System",
    description: "Real-time traffic monitoring system using YOLO and OpenCV for vehicle detection, with intelligent signal optimization algorithms.",
    techStack: ["Python", "YOLO", "OpenCV", "Computer Vision", "Signal Optimization"],
    githubUrl: "https://github.com/",
    featured: true,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {project.featured && (
                <div className="mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              )}
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {project.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center space-x-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Code className="h-4 w-4" />
                  <span className="text-sm">View Code</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
