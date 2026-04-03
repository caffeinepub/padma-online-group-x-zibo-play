import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ObjectivesSection } from "./components/ObjectivesSection";
import { TechnologySection } from "./components/TechnologySection";
import { VisionSection } from "./components/VisionSection";

export default function App() {
  return (
    <div className="min-h-screen font-poppins w-full overflow-x-hidden">
      <Navbar />
      <main className="w-full">
        <HeroSection />
        <AboutSection />
        <VisionSection />
        <ObjectivesSection />
        <TechnologySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
