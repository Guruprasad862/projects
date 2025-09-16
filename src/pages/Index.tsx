import HeroSection from "@/components/HeroSection";
import FeatureCards from "@/components/FeatureCards";
import JournalInterface from "@/components/JournalInterface";
import ChatInterface from "@/components/ChatInterface";
import PrivacyFooter from "@/components/PrivacyFooter";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeatureCards />
      <JournalInterface />
      <ChatInterface />
      <PrivacyFooter />
    </div>
  );
};

export default Index;
