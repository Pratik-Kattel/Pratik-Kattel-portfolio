import Link from "next/link";
import Image from "next/image";
import { HiArrowRight, HiDownload, HiBriefcase } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  Sparkles,
  Send,
  Award,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Search,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import TypingText from "@/components/TypingText";
import HeroSceneWrapper from "@/components/HeroSceneWrapper";
import AnimatedSection from "@/components/AnimatedSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import RecruiterMatchTool from "@/components/RecruiterMatchTool";
import ProjectCard from "@/components/ProjectCard";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolioData";

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="flex flex-col gap-20 sm:gap-28 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 sm:pt-28">
        <HeroSceneWrapper />

        <div className="container-narrow mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* Recruiter Live Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 mb-5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Actively Considering Full-Time & Remote Roles</span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                Executive & Engineering Portfolio
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight mb-4 leading-tight">
                Pratik <span className="gradient-text">Kattel</span>
              </h1>

              <div className="text-lg sm:text-2xl mb-6 h-10 flex items-center justify-center lg:justify-start">
                <TypingText />
              </div>

              <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                <strong className="text-foreground font-semibold">Chief Administrative Officer</strong> at{" "}
                <span className="text-primary font-semibold">Tech Trendo</span> and versatile{" "}
                <strong className="text-foreground font-semibold">Full Stack Engineer</strong>. Building high-velocity cross-platform mobile apps with <strong className="text-foreground">Flutter</strong>, scalable backends with <strong className="text-foreground">Django & Node.js</strong>, and leading operational execution.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-xs sm:text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all glow-md shadow-lg shadow-primary/20 hover:scale-[1.02]"
                >
                  <Send className="w-4 h-4" />
                  Hire Pratik / Quick Contact
                </Link>

                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-xs sm:text-sm glass border-border hover:border-primary/50 text-foreground transition-all hover:scale-[1.02]"
                >
                  <HiBriefcase className="w-4 h-4 text-primary" />
                  View Experience (CAO)
                </Link>

                <a
                  href={PERSONAL_INFO.cvUrl}
                  download
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-xs sm:text-sm glass border-border hover:border-primary/50 text-foreground transition-all"
                  title="Download Resume"
                >
                  <HiDownload className="w-4 h-4" />
                  <span>Resume</span>
                </a>
              </div>

              {/* Quick links & socials */}
              <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start text-xs text-muted-foreground">
                <span className="font-medium text-foreground/80">Connect:</span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <FaGithub className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <FaLinkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  <FaWhatsapp className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Right Photo & Floating Badges */}
            <div className="relative flex-shrink-0">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                {/* Glow backdrop */}
                <div
                  className="absolute -inset-4 rounded-full opacity-35 blur-3xl"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(190 95% 50%), hsl(260 80% 60%))",
                  }}
                />

                {/* Profile Image */}
                <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-primary/30 p-1 bg-background/50 shadow-2xl">
                  <Image
                    src="/images/pratik.png"
                    alt="Pratik Kattel"
                    fill
                    sizes="(max-width: 768px) 256px, 384px"
                    priority
                    className="object-cover rounded-full"
                  />
                </div>

                {/* Floating Badge 1: Tech Trendo CAO */}
                <div className="absolute -bottom-3 -left-2 sm:left-0 glass rounded-xl px-4 py-2.5 border border-primary/30 shadow-xl flex items-center gap-2.5 bg-background/90 backdrop-blur-md">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    CAO
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Current Role</p>
                    <p className="text-xs font-bold text-foreground">Tech Trendo</p>
                  </div>
                </div>

                {/* Floating Badge 2: Tech Stacks */}
                <div className="absolute -top-3 -right-2 glass rounded-xl px-4 py-2 border border-primary/30 shadow-xl flex items-center gap-2 bg-background/90 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-foreground">Flutter & Django</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiter & Stats Ribbon */}
      <section className="container-narrow mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PERSONAL_INFO.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-5 text-center border border-border/70 hover:border-primary/40 transition-all"
            >
              <p className="text-lg sm:text-xl font-extrabold text-foreground gradient-text">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recruiter Suitability & Match Tool */}
      <section className="container-narrow mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <RecruiterMatchTool />
        </AnimatedSection>
      </section>

      {/* Work Experience Section (Highlighting Tech Trendo Progression) */}
      <section className="container-narrow mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2">
                <TrendingUp className="w-3.5 h-3.5" /> Career Journey
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Work <span className="gradient-text">Experience</span> & Leadership
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                From Flutter Developer Intern to Chief Administrative Officer (CAO) at Tech Trendo.
              </p>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline self-start sm:self-auto"
            >
              Full Experience Breakdown <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ExperienceTimeline />
        </AnimatedSection>
      </section>

      {/* Featured Projects */}
      <section className="container-narrow mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Built & Deployed
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Featured <span className="gradient-text">Projects</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Mobile applications, full-stack architectures, and AI conversational systems.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline self-start sm:self-auto"
            >
              Browse All Projects ({PROJECTS.length}) <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Job Search & Opportunities Portal Banner */}
      <section className="container-narrow mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="glass gradient-border rounded-2xl p-8 sm:p-12 relative overflow-hidden bg-gradient-to-r from-card/90 via-primary/[0.04] to-card/90">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-4">
                <Search className="w-3.5 h-3.5" />
                New: Career Radar & Job Finder
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3">
                Looking for Your Next Flutter, Full-Stack or Leadership Hire?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Explore the interactive Job Search Hub to browse curated opportunities, run live queries across LinkedIn and RemoteOK, or submit your company's open position directly to Pratik for fast review.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
                >
                  <Search className="w-4 h-4" /> Launch Job Search & Radar
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
                >
                  <Send className="w-4 h-4" /> Message Directly
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Direct Contact CTA */}
      <section className="container-narrow mx-auto px-4 sm:px-6 text-center">
        <AnimatedSection>
          <div className="max-w-xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Let's Build Something <span className="gradient-text">Exceptional</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Whether you have an immediate full-time opening, high-impact contract, or mobile app project, feel free to reach out directly.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
              >
                <Send className="w-4 h-4" /> Get in Touch
              </Link>
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-medium glass border-border hover:border-emerald-500/50 text-foreground transition-all"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-400" /> WhatsApp Chat
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
