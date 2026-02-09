import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
import CTASection from "../components/CTASection";
import { Target, Eye, Lightbulb, Code, Users, TrendingUp } from "lucide-react";

const values = [
  { icon: Lightbulb, title: "Innovation First", description: "We explore emerging technologies and apply them to solve real problems — not just follow trends." },
  { icon: Code, title: "Engineering Excellence", description: "Clean architecture, thorough testing, and documentation are non-negotiable in everything we ship." },
  { icon: Users, title: "Partnership Mindset", description: "We embed with your team, understand your domain, and build as if it's our own product." },
  { icon: TrendingUp, title: "Scalable by Design", description: "Every solution we deliver is architected to grow — from your first 100 users to your first million." },
];

const milestones = [
  { year: "2023", title: "Founded", description: "GensAI Technologies established with a vision to bridge AI, Blockchain, and modern web development." },
  { year: "2024", title: "First Major Deployments", description: "Delivered AI agents and DeFi protocols for early clients across fintech and enterprise automation." },
  { year: "2025", title: "Expanding Horizons", description: "Growing team, deeper R&D in zero-knowledge systems, and partnerships with global startups and enterprises." },
  { year: "2026", title: "The Road Ahead", description: "Building the next generation of intelligent, decentralized systems for a trustless, autonomous world." },
];

const About = () => {
  return (
    <Layout>
      <section className="pt-24 pb-12 hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="text-xs font-medium text-primary uppercase tracking-widest">About Us</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-3 mb-4">
              The Team Behind <span className="gradient-text">GensAI</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We're engineers, researchers, and builders obsessed with creating technology that matters.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatedSection>
              <div className="glass rounded-2xl p-8 h-full gradient-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To democratize access to intelligent, decentralized technology by building products that are secure, scalable, and beautifully engineered — empowering businesses of every size to compete in the AI and Web3 era.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="glass rounded-2xl p-8 h-full gradient-border">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <Eye className="text-accent" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A world where intelligent systems and decentralized infrastructure are the default — where technology amplifies human potential and operates with transparency, fairness, and trust.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 mesh-gradient">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">What Drives Us</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="flex gap-4 p-6 rounded-xl glass">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <v.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">{v.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Our Journey</h2>
          </AnimatedSection>
          <div className="max-w-2xl mx-auto space-y-8">
            {milestones.map((m, i) => (
              <AnimatedSection key={m.year} delay={i * 0.1}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary shrink-0 mt-1.5" />
                    {i < milestones.length - 1 && <div className="w-px flex-1 bg-border/50 mt-2" />}
                  </div>
                  <div className="pb-8">
                    <span className="text-xs font-bold text-primary">{m.year}</span>
                    <h3 className="font-semibold text-foreground mt-1">{m.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{m.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;
