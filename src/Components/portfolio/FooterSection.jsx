import React from 'react';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/MaVe1000', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/m-veronica-rebolleda', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:rebolledaver@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-slate-400 flex items-center gap-2 justify-center md:justify-start">
              © {currentYear} Hecho con <Heart className="w-4 h-4 text-red-500 fill-red-500" /> por María Verónica Rebolleda
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-blue-400 hover:bg-slate-800 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}