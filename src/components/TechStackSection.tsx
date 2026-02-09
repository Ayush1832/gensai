import AnimatedSection from "./AnimatedSection";

const stacks = [
  {
    category: "Artificial Intelligence",
    color: "primary",
    items: ["LLMs & RAG", "AI Agents", "Computer Vision", "NLP", "MLOps", "Automation"],
  },
  {
    category: "Blockchain & Web3",
    color: "accent",
    items: ["Ethereum", "Solidity", "Rust", "Smart Contracts", "ZK Proofs", "Account Abstraction"],
  },
  {
    category: "Web & Cloud",
    color: "primary",
    items: ["Next.js", "React", "Node.js", "TypeScript", "AWS / GCP", "DevOps & CI/CD"],
  },
];

const TechStackSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs font-medium text-primary uppercase tracking-widest">Our Stack</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Technologies We Master
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We use battle-tested tools and bleeding-edge tech to build systems that last.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stacks.map((stack, index) => (
            <AnimatedSection key={stack.category} delay={index * 0.1}>
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4 text-foreground text-sm">{stack.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        stack.color === "accent"
                          ? "bg-accent/10 text-accent"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
