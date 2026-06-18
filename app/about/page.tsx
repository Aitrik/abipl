import About from "../components/About";
import CertificationsSection from "../components/Certifications";
import FarmSupportSection from "../components/FarmSection";
import PageHero from "../components/PageHeader";
import TestimonialsSection from "../components/Testimonials";


export default function Home() {
    return (
        <>
            <PageHero
                badge="About Sujala"
                title="Preserving Traditional Taste Since 2017"
                description="From authentic Muri and Khoi to modern packaged food products, Sujala combines tradition with quality."
            />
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
            <TestimonialsSection />
        </>
    );
}
