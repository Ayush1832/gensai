import { Zap, Shield, FlaskConical, Rocket } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const reasons = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Agile sprints and rapid prototyping to get your product to market faster without compromising quality.",
  },
  {
    icon: Shield,
    title: "Secure & Scalable",
    description: "Enterprise-grade security practices with architectures designed to handle millions of users from day one.",
  },
  {
    icon: FlaskConical,
    title: "Research-Driven",
    description: "We stay at the frontier — integrating the latest in AI research, zero-knowledge proofs, and modern tooling.",
  },
  {
    icon: Rocket,
    title: "Startup to Enterprise",
    description: "Whether you're a seed-stage startup or a Fortune 500, we adapt our approach to match your pace and scale.",
  },
];

const WhySection = () => {
  return (
    <section className="py-24 mesh-gradient">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs font-medium text-accent uppercase tracking-widest">Why GensAI</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Why Teams Choose Us
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We don't just write code. We engineer competitive advantages.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <AnimatedSection key={reason.title} delay={index * 0.1}>
              <div className="flex gap-4 p-6 rounded-xl glass hover:border-primary/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <reason.icon className="text-accent" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">{reason.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
