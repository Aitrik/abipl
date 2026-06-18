import PageHero from "../components/PageHeader";
import Products from "../components/Products";


export default function Home() {
    return (
        <>
            <PageHero
                badge="Our Products"
                title="Traditional Taste, Trusted Quality"
                description="Explore Sujala's range of premium food products including Puffed Rice (Muri), Parched Rice (Khoi), Poha (Chivda), Hakka Noodles and Special Chow, carefully prepared and hygienically packaged for everyday enjoyment."
            />
            <Products />
        </>
    );
}
