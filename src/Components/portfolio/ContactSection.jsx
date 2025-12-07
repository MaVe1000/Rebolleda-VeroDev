import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "rebolledaver@gmail.com",
      href: "mailto:rebolledaver@gmail.com"
    },
    {
      icon: Phone,
      label: "Teléfono",
      value: "(+54) 297 412-6698",
      href: "tel:+542974126698"
    },
    {
      icon: MapPin,
      label: "Ubicación",
      value: "Córdoba, Argentina"
    }
  ];

  return (
    <section id="contact" className="relative py-32 bg-gradient-to-b from-slate-950 via-blue-950/20 to-slate-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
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
            Trabajemos <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Juntos</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            ¿Tienes un proyecto en mente? Me encantaría escucharte
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">{info.label}</h3>
                {info.href ? (
                  <a href={info.href} className="text-slate-400 hover:text-blue-400 transition-colors">
                    {info.value}
                  </a>
                ) : (
                  <p className="text-slate-400">{info.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  viewport={{ once: true }}
  className="text-center"
>
  <a
    href="mailto:rebolledaver@gmail.com"
    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all"
  >
    <Mail size={20} />
    Enviar un mensaje
  </a>
</motion.div>
        </div>
      </div>
    </section>
  );
}