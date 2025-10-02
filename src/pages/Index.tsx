import HeroSection from "@/components/HeroSection";
import TournamentSection from "@/components/TournamentSection";
import WinnersSection from "@/components/WinnersSection";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar/>
      <HeroSection />
      <TournamentSection />
      {/* <WinnersSection /> */}
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Index;
