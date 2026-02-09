import { Brain, Blocks, Globe } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  {
    icon: Brain,
    title: "AI Solutions",
    description: "From LLMs and autonomous agents to computer vision and predictive analytics — we build AI that delivers real business impact.",
  },
  {
    icon: Blocks,
    title: "Blockchain & Web3",
    description: "Smart contracts, DeFi protocols, dApps, and token ecosystems built with security-first architecture on leading chains.",
  },
  {
    icon: Globe,
    title: "Modern Web & SaaS",
    description: "High-performance web applications, dashboards, and SaaS platforms engineered for scale with modern frameworks.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs font-medium text-primary uppercase tracking-widest">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Engineering the Future
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Three pillars of innovation that power everything we build.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1}>
              <div className="group relative glass rounded-2xl p-8 h-full hover:border-primary/30 transition-all duration-300 gradient-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
