import Navbar from "@/src/components/navbar";
import HeroSection from "@/src/components/hero-section";
import ServicesSection from "../components/services-section";
import BestWashSection from "../components/best-wash-section";
import FeaturesSection from "../components/features-section";
import ExperienceSection from "../components/experience-section";
import TestimonialSection from "../components/testimonial-section";
import Footer from "../components/footer";
import ContactSection from "../components/contact-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f1f1f1] overflow-hidden flex flex-col font-sans relative selection:bg-[#df4a32] selection:text-white">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <BestWashSection />
      <FeaturesSection />
      <TestimonialSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}