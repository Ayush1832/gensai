import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
import CTASection from "../components/CTASection";
import { Bot, Cpu, BarChart3, Workflow, Blocks, FileCode, Wallet, Lock, Globe, Layers, Gauge, Server } from "lucide-react";

const serviceCategories = [
  {
    title: "AI Development",
    subtitle: "Intelligent systems that learn, adapt, and deliver value",
    description: "We design and deploy AI-powered products — from conversational agents and recommendation engines to document intelligence and autonomous workflows.",
    who: "SaaS companies, enterprises automating operations, and startups building AI-native products.",
    value: "Reduce operational costs, unlock data-driven insights, and create user experiences that feel magical.",
    items: [
      { icon: Bot, label: "AI Agents & Chatbots" },
      { icon: Cpu, label: "LLM Integration & Fine-tuning" },
      { icon: BarChart3, label: "Predictive Analytics" },
      { icon: Workflow, label: "Process Automation" },
    ],
  },
  {
    title: "Blockchain & Web3",
    subtitle: "Decentralized infrastructure built for trust and scale",
    description: "We architect and audit smart contracts, build DeFi protocols, and create seamless Web3 experiences — from token launches to cross-chain bridges.",
    who: "DeFi protocols, NFT platforms, DAOs, and enterprises exploring tokenization.",
    value: "Launch secure, auditable, and compliant blockchain products that users and investors trust.",
    items: [
      { icon: Blocks, label: "DeFi Protocols" },
      { icon: FileCode, label: "Smart Contracts" },
      { icon: Wallet, label: "Wallets & dApps" },
      { icon: Lock, label: "Security Audits" },
    ],
  },
  {
    title: "Web & SaaS Development",
    subtitle: "Scalable platforms that users love",
    description: "We build modern web applications, internal tools, and SaaS platforms with pixel-perfect UI, robust APIs, and infrastructure that scales effortlessly.",
    who: "Startups building MVPs, scale-ups needing dashboards, and enterprises modernizing legacy systems.",
    value: "Ship faster with clean architecture, reduce technical debt, and delight users with premium experiences.",
    items: [
      { icon: Globe, label: "Full-Stack Applications" },
      { icon: Layers, label: "SaaS Platforms" },
      { icon: Gauge, label: "Admin Dashboards" },
      { icon: Server, label: "Cloud & DevOps" },
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      <section className="pt-24 pb-12 hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="text-xs font-medium text-primary uppercase tracking-widest">Services</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-3 mb-4">
              What We <span className="gradient-text">Build</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              End-to-end engineering across AI, Blockchain, and Web — tailored to your stage and scale.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {serviceCategories.map((cat, catIndex) => (
        <section key={cat.title} className={`py-20 ${catIndex % 2 === 1 ? "mesh-gradient" : ""}`}>
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <AnimatedSection>
                <span className="text-xs font-medium text-accent uppercase tracking-widest">{cat.subtitle}</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">{cat.title}</h2>
                <p className="text-muted-foreground max-w-2xl mb-8 leading-relaxed">{cat.description}</p>
              </AnimatedSection>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {cat.items.map((item, i) => (
                  <AnimatedSection key={item.label} delay={i * 0.05}>
                    <div className="glass rounded-xl p-5 text-center hover:border-primary/30 transition-all">
                      <item.icon className="mx-auto text-primary mb-3" size={24} />
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass rounded-xl p-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Who It's For</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{cat.who}</p>
                  </div>
                  <div className="glass rounded-xl p-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Business Value</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{cat.value}</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ))}

      <CTASection />
    </Layout>
  );
};

export default Services;
