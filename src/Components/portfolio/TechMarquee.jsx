import React from 'react';
import { motion } from 'framer-motion';

export default function TechMarquee() {
  const techItems = [
    "HTML5", "CSS3", "JavaScript", "TypeScript", "Angular",
    "React", "Vue.js", "Bootstrap", "Tailwind CSS",
    "Git", "GitHub", "Figma", "Java", "Spring Boot"
  ];

  return (
    <div className="relative py-8 bg-slate-900/50 border-y border-slate-800 overflow-hidden">
      <div className="flex">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {[...techItems, ...techItems].map((tech, index) => (
            <span key={index} className="text-slate-400 text-lg font-medium flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full" />
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}