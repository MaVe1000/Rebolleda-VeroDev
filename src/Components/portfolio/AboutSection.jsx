/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, Rocket, Heart } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: Code2,
      title: "Desarrollo Frontend",
      description:
        "HTML5, CSS3, JavaScript/TypeScript, Angular, React y Vue.js para interfaces modernas",
    },
    {
      icon: Sparkles,
      title: "Diseño Responsivo",
      description:
        "Interfaces adaptables que funcionan perfectamente en cualquier dispositivo",
    },
    {
      icon: Rocket,
      title: "Metodologías Ágiles",
      description:
        "Experiencia trabajando en equipos con Git, Jira y prácticas colaborativas",
    },
    {
      icon: Heart,
      title: "Pasión por UX",
      description:
        "Enfocada en crear experiencias digitales centradas en el usuario",
    },
  ];

  return (
    <section id="about" className="relative py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Sobre{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Mí
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            ¡Hola! Soy una Desarrolladora Frontend con experiencia práctica en
            la construcción de interfaces web responsivas, integración de APIs
            RESTful y aplicación de prácticas modernas de desarrollo. Trabajé en
            proyectos donde contribuí a flujos de trabajo reales, implementé
            mejoras de UI y colaboré con equipos multifuncionales. Actualmente
            continuo ampliando mis conocimientos, incorporando Rust para contratos
            inteligentes en Web 3 y desarrollos con React y Next.Js. Soy una
            persona Apasionada por la tecnología, la experiencia de usuario y la
            conectividad global.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 h-full hover:border-blue-500/50 transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
