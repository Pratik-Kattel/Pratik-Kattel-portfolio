import { memo } from "react";
import { FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = memo(() => (
  <footer className="border-t border-border/50 py-8 mt-auto">
    <div className="container-narrow mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Pratik Kattel. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <a href="https://github.com/Pratik-Kattel" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub">
          <FaGithub className="w-5 h-5" />
        </a>
        <a href="mailto:kattelpratik007@gmail.com" className="hover:text-primary transition-colors" aria-label="Email">
          <FaEnvelope className="w-5 h-5" />
        </a>
        <a href="tel:+9779827388429" className="hover:text-primary transition-colors" aria-label="Phone">
          <FaPhone className="w-5 h-5" />
        </a>
      </div>
    </div>
  </footer>
));

Footer.displayName = "Footer";
export default Footer;
