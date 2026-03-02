import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import DeveloperSection from "./DeveloperSection";
import GeneratorSection from "./GeneratorSection";
import Footer from "./Footer";

function Home() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DeveloperSection />
      <GeneratorSection />
      <Footer />
    </div>
  );
}

export default Home;
