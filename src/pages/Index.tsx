import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stations from "@/components/Stations";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <Hero />
      </div>
      <Stations />
      <Services />
      <Footer />
    </div>
  );
};

export default Index;
