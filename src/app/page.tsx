import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import WritingsSection from "@/components/WritingsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      {/* Top Header & Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main id="main-content" className="flex-1">
        {/* 01 — Home / Hero */}
        <Hero />

        {/* 02 — Selected Projects */}
        <ProjectsSection />

        {/* 03 — Experience & Recognition */}
        <ExperienceSection />

        {/* 04 — Skills & Stack */}
        <SkillsSection />

        {/* 05 — Writings */}
        <WritingsSection />

        {/* 06 — Contact */}
        <ContactSection />
      </main>

      {/* Colophon & Footer */}
      <Footer />
    </div>
  );
}
