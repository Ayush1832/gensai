import Layout from "../components/Layout";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import WhySection from "../components/WhySection";
import TechStackSection from "../components/TechStackSection";
import CTASection from "../components/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <WhySection />
      <TechStackSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
