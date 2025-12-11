/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      type: "work",
      title: "Frontend Developer Trainee",
      company: "MindDev Perú",
      period: "Julio 2025 - Diciembre 2025",
      description: [
        "Desarrollo de interfaces responsivas e interactivas",
        "Colaboración con equipos de diseño y backend",
        "Versionado de código con Git/GitHub",
        "Testing y debugging con Selenium",
        "Seguimiento de tareas con metodologías ágiles (Jira/Trello)",
      ],
    },
    {
      type: "work",
      title: "Administradora Contable",
      company: "VITEX",
      period: "2011 - Presente",
      description: [
        "Coordinación de flujos de trabajo y documentación",
        "Atención al cliente y gestión de registros digitales",
        "Optimización de procesos administrativos",
      ],
    },
  ];

  const education = [
    {
      title: "Frontend Development",
      institution: "Ingenias | Fundación YPF",
      period: "2024 - 2025",
    },
    {
      title: "Backend con Java y Spring Boot",
      institution: "Alura Latam + Oracle",
      period: "2025 - 2026",
    },
    {
      title: "Software Testing",
      institution: "GlobalLogic & Edutin",
      period: "2024 - 2025",
    },
    {
      title: "Técnico en Administración de Empresas",
      institution: "Chubut",
      period: "2009",
    },
  ];

  const certifications = [
    "REACT JS - Talento Tech. Buenos Aires",
    "HTML & CSS (Flexbox / Responsive) - Alura Latam",
    "Git & GitHub - Alura Latam",
    "Java OOP & Basics - Alura Latam",
    "JavaScript Programming Logic - Alura Latam",
    "QA Fundamentals - Edutin / GlobalLogic",
    "SQL Basics - Desafío Latam",
  ];

  return (
    <section id="experience" className="relative py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Experiencia{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Profesional
              </span>
            </h2>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-slate-600 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {exp.title}
                      </h3>
                      <p className="text-blue-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-slate-400 text-sm mt-2 md:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2 text-slate-400">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-blue-400 mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Educación
              </h2>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300"
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    {edu.title}
                  </h3>
                  <p className="text-purple-400 text-sm font-medium mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-slate-500 text-sm">{edu.period}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Certificaciones
              </h2>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-3 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl p-4 hover:border-green-500/50 transition-all duration-300"
                >
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-slate-300">{cert}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
