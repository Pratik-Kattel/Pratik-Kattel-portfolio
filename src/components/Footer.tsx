import { memo } from "react";
import Link from "next/link";
import { FaGithub, FaEnvelope, FaPhone, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

const Footer = memo(() => (
  <footer className="border-t border-border/50 bg-card/30 backdrop-blur-md pt-12 pb-8 mt-auto">
    <div className="container-narrow mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        {/* Brand & Bio */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold gradient-text">{PERSONAL_INFO.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
              CAO & Full Stack
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
            Chief Administrative Officer at Tech Trendo & Full Stack Engineer specializing in Flutter mobile apps, Django/Node.js backends, and technical leadership. Open to high-impact career opportunities and client projects.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:text-primary transition-colors text-muted-foreground"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:text-primary transition-colors text-muted-foreground"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-lg glass hover:text-primary transition-colors text-muted-foreground"
              aria-label="Direct Email"
            >
              <FaEnvelope className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:text-emerald-400 transition-colors text-muted-foreground"
              aria-label="WhatsApp Chat"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="p-2 rounded-lg glass hover:text-primary transition-colors text-muted-foreground"
              aria-label="Phone Call"
            >
              <FaPhone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Explore
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/experience" className="hover:text-primary transition-colors">
                Experience & CAO Journey
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-primary transition-colors">
                Flagship Projects
              </Link>
            </li>
            <li>
              <Link href="/skills" className="hover:text-primary transition-colors">
                Skills & Tech Matrix
              </Link>
            </li>
            <li>
              <Link href="/jobs" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
                Job Search & Career Radar <ArrowUpRight className="w-3 h-3" />
              </Link>
            </li>
            <li>
              <Link href="/resume" className="hover:text-primary transition-colors">
                ATS Web Resume
              </Link>
            </li>
          </ul>
        </div>

        {/* Recruiter & Contact Hub */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
            For Recruiters
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-foreground text-xs font-medium">Available for Hire</span>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary transition-colors">
                Hire Pratik (Direct Form)
              </Link>
            </li>
            <li>
              <a href={PERSONAL_INFO.cvUrl} download className="hover:text-primary transition-colors">
                Download PDF Resume
              </a>
            </li>
            <li className="text-xs text-muted-foreground/80 pt-1">
              Location: Kathmandu, Nepal (Available for Remote Worldwide)
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Pratik Kattel. Built with Next.js, TypeScript & Tailwind CSS.</p>
        <p className="flex items-center gap-1 text-muted-foreground/70">
          Ranked for Flutter, Django, Full-Stack & Executive Leadership.
        </p>
      </div>
    </div>
  </footer>
));

Footer.displayName = "Footer";
export default Footer;
