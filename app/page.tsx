import ToonhubHero from "./components/ToonhubHero";
import About from "./components/About";
import Products from "./components/Products";
import FarmSupportSection from "./components/FarmSection";
import TestimonialsSection from "./components/Testimonials";
import ContactSection from "./components/Contact";
import CertificationsSection from "./components/Certifications";

export default function Home() {
  return (
    <>
      <ToonhubHero />
      <About />
      <FarmSupportSection />
      <CertificationsSection
        title="Trusted & Certified"
        certifications={[
          {
            image: "/images/certifications/fssai.png",
            title: "FSSAI Approved",
          },
          {
            image: "/images/certifications/msme.png",
            title: "MSME Registered",
          },
          {
            image: "/images/certifications/fire_license.png",
            title: "Fire License Approved",
          },
        ]}
      />
      <Products />

      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
