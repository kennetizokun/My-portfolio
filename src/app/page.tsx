import ContactSection from "./components/contact/ContactSection";
import About from "./components/home/About";
import HeroSection from "./components/home/hero/HeroSection";
import ServiceSection from "./components/home/service/ServiceSection";
import ProjectSection from "./components/projects/ProjectSection";
import SkillSection from "./components/skills/SkillSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiceSection />
      <ProjectSection />
      <SkillSection />
      <About />
      <ContactSection/>
    </>
  );
}
