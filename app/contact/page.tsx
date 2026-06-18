import ContactSection from "../components/Contact";
import PageHero from "../components/PageHeader";


export default function Home() {
    return (
        <>
            <PageHero
                badge="Contact Us"
                title="Let's Build Something Healthy Together"
                description="Get in touch with our team for distributor inquiries, bulk orders and business partnerships."
            />
            <ContactSection />
        </>
    );
}
