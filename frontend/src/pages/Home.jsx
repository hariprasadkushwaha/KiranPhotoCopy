import FloatingActions from "../components/FloatingActions";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import PageTransition from "../layouts/PageTransition";
import Hero from "../sections/Hero";
import HowItWorks from "../sections/HowItWorks";
import MiniContact from "../sections/MiniContact";
import PopularServicesPreview from "../sections/PopularServicesPreview";
import PricingPreview from "../sections/PricingPreview";
import QuickActions from "../sections/QuickActions";

const Home = () => {
  return (
    <PageTransition>
      <main className="bg-white text-slate-950">
        <Hero />
        <QuickActions />
        <PopularServicesPreview />
        <HowItWorks />
        <PricingPreview />
        <Testimonials />
        <Gallery />
        <MiniContact />
        <Footer />
        <FloatingActions />
      </main>
    </PageTransition>
  );
};

export default Home;
