"use client";

import { motion } from "framer-motion";
import { Code, Link, Mail, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    name: "Email",
    url: "mailto:arjitkhare0@gmail.com",
    icon: Mail,
    color: "text-red-600 dark:text-red-400",
  },
  {
    name: "GitHub",
    url: "https://github.com/",
    icon: Code,
    color: "text-gray-800 dark:text-gray-300",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/ArjitKhare/",
    icon: ExternalLink,
    color: "text-yellow-600 dark:text-yellow-400",
  },
  {
    name: "LinkedIn",
    url: "#",
    icon: Link,
    color: "text-blue-600 dark:text-blue-400",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              I'm always interested in hearing about new opportunities and exciting projects. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Icon className={`h-5 w-5 ${link.color}`} />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {link.name}
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 text-center"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Let's Connect
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              I'm open to freelance work, full-time opportunities, and interesting collaborations.
            </p>
            <button
              onClick={() => {
                const subject = encodeURIComponent("Portfolio Contact - Arjit Khare");
                const body = encodeURIComponent("Hi Arjit,\n\nI came across your portfolio and would like to connect regarding...\n\nLooking forward to hearing from you!\n\nBest regards");
                window.location.href = `mailto:arjitkhare0@gmail.com?subject=${subject}&body=${body}`;
              }}
              className="inline-block mt-6 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Send me an email
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
