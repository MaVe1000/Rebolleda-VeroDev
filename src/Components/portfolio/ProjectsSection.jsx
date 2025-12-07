/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

export default function ProjectsSection() {
  const projects = [
    {
      title: 'EMPRENDO - Landing Page',
      description: 'Landing page responsive para emprendedores con filtros dinámicos y consumo de News API. Diseño moderno y funcional enfocado en la experiencia del usuario.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'News API'],
      github: 'https://github.com/MaVe1000/Emprendo-Proyecto-final',
      featured: true
    },
    {
      title: 'Currency Converter Web',
      description: 'Aplicación web de conversión de divisas en tiempo real con interfaz intuitiva y enfoque en UX. Integración con API de tasas de cambio.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'API REST'],
      github: 'https://github.com/MaVe1000/Money_Conversor',
      featured: true
    },
    {
      title: 'Blog CEO MindDev',
      description: 'Blog optimizado para SEO desarrollado en equipo, con diseño responsivo y moderno utilizando Tailwind CSS.',
      technologies: ['HTML', 'JavaScript', 'Tailwind CSS', 'SEO'],
      github: 'https://github.com/MaVe1000/minddev-blog-seo-equipo1.git',
      featured: false
    },
    {
      title: 'Currency Converter Java',
      description: 'Aplicación de consola en Java para conversión de divisas con integración a Divisa API. Proyecto backend con buenas prácticas de programación.',
      technologies: ['Java', 'API REST', 'OOP'],
      github: 'https://github.com/MaVe1000/ConversorMonedasApiConJava',
      featured: false
    }
  ];

  return (
    <section id="projects" className="relative py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Proyectos <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Destacados</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Una selección de mis trabajos más recientes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-600 transition-all duration-300 h-full">
                <div className="p-8">
                  {project.featured && (
                    <div className="inline-block px-4 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-4">
                      Destacado
                    </div>
                  )}
                  
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-slate-800 text-blue-400 text-sm rounded-lg border border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-800 transition-all"
                    >
                      <Github size={16} />
                      Ver código
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}