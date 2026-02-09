import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">G</span>
              </div>
              <span className="font-bold text-lg text-foreground">GensAI Technologies</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
              Building intelligent systems for the decentralized future. We combine AI, Blockchain, and modern web technologies to deliver transformative solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Company</h4>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-muted-foreground text-sm hover:text-foreground transition-colors">About Us</Link>
              <Link to="/services" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Services</Link>
              <Link to="/contact" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Services</h4>
            <div className="flex flex-col gap-2">
              <span className="text-muted-foreground text-sm">AI Solutions</span>
              <span className="text-muted-foreground text-sm">Blockchain & Web3</span>
              <span className="text-muted-foreground text-sm">Web & SaaS</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} GensAI Technologies Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Built with precision. Powered by innovation.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
