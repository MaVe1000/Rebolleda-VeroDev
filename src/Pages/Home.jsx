import React from "react";
import Navbar from "../Components/portfolio/Navbar";
import HeroSection from "../Components/portfolio/HeroSection";
import TechMarquee from "../Components/portfolio/TechMarquee";
import AboutSection from "../Components/portfolio/AboutSection";
import SkillsSection from "../Components/portfolio/SkillsSection";
import ProjectsSection from "../Components/portfolio/ProjectsSection";
import ExperienceSection from "../Components/portfolio/ExperienceSection";
import ContactSection from "../Components/portfolio/ContactSection";
import Footer from "../Components/portfolio/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <HeroSection />
      <TechMarquee />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
