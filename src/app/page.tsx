import Navbar from "@/components/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/HeroSection";
import DualTechTicker from "@/components/DualTechTicker";
import AboutSection from "@/components/AboutSection";
import TechUniverseSection from "@/components/TechUniverseSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import AiLabSection from "@/components/AiLabSection";
import EducationSection from "@/components/EducationSection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import PortfolioAssistant from "@/components/PortfolioAssistant";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-electric-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <DualTechTicker />
        <AboutSection />
        <TechUniverseSection />
        <ProjectsSection />
        <AiLabSection />
        <ExperienceSection />
        <EducationSection />
        <AchievementsSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <PortfolioAssistant />
      <Footer />
    </div>
  );
}
