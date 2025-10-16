import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ModalityCards } from "@/components/ModalityCards";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ModalityCards />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
