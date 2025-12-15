import React from "react";
import { motion } from "framer-motion";

export default function SkillsSection() {
  const skillsData = {
    frontend: {
      label: "Frontend",
      color: "from-blue-400 to-cyan-400",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "Angular",
        "React.js",
        "Vue.js",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    backend: {
      label: "Backend & Database",
      color: "from-purple-400 to-pink-400",
      skills: ["Java", "Rust", "Spring Boot", "PostgreSQL", "MySQL", "MongoDB"],
    },
    tools: {
      label: "Herramientas & Testing",
      color: "from-orange-400 to-red-400",
      skills: [
        "Git/GitHub",
        "VS Code",
        "IntelliJ",
        "Figma",
        "Jira",
        "Trello",
        "ClickUp",
        "Selenium IDE",
        "RESTful APIs",
        "Selenium IDE",
      ],
    },

    analytics: {
      label: "Analytics & Other",
      color: "from-green-400 to-emerald-400",
      skills: [
        "Google Analytics",
        "Google Tag Manager",
        "UI/UX Fundamentals",
        "Responsive Design",
        "Agile Methodologies",
      ],
    },
  };

  return (
    <section
      id="skills"
      className="relative py-32 bg-gradient-to-b from-slate-950 via-blue-950/20 to-slate-950 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Habilidades{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              &amp; Tecnologías
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Herramientas y tecnologías con las que trabajo día a día
          </p>
        </motion.div>

        <div className="space-y-16">
          {Object.entries(skillsData).map(([category, data], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3
                className={`text-2xl font-bold mb-8 bg-gradient-to-r ${data.color} bg-clip-text text-transparent`}
              >
                {data.label}
              </h3>
              <div className="flex flex-wrap gap-4">
                {data.skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                    className="px-6 py-3 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl text-slate-300 font-medium hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300 cursor-pointer"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
