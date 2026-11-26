"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowRight, HiDownload, HiCode, HiGlobeAlt } from "react-icons/hi";
import { HiBriefcase } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import PageTransition from "@/components/PageTransition";
import TypingText from "@/components/TypingText";
import AnimatedSection from "@/components/AnimatedSection";
import HeroSceneWrapper from "@/components/HeroSceneWrapper";

const projects = [
  {
    title: "BolChal",
    desc: "A modern conversational chatbot built with Flutter and powered by the Gemini API for natural interactions.",
    tags: ["Flutter", "Gemini API", "Dart", "AI"],
  },
  {
    title: "Learn Loop App",
    desc: "A full-stack learning platform with JWT auth, OTP verification, and complete CRUD operations.",
    tags: ["Flutter", "Node.js", "MongoDB", "Express"],
  },
  {
    title: "GharKhoj App",
    desc: "A comprehensive property finder app for Nepal with interactive Google Maps and location search.",
    tags: ["Flutter", "Google Maps", "Geolocation"],
  },
];

const highlights = [
  {
    icon: <HiCode className="w-6 h-6" />,
    title: "Full Stack Flutter Development",
    desc: "Building high-performance iOS and Android cross-platform mobile apps with Flutter & Dart, backed by scalable Django and Node.js architectures.",
  },
  {
    icon: <HiBriefcase className="w-6 h-6" />,
    title: "Technical Leadership & Ops",
    desc: "Experienced across the complete software development lifecycle — from mobile UI and backend architecture to sprint execution and cross-team coordination.",
  },
  {
    icon: <HiGlobeAlt className="w-6 h-6" />,
    title: "Remote & Global Delivery",
    desc: "Based in Itahari, Nepal, crafting production-grade software solutions for clients and teams across multiple time zones.",
  },
];

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroSceneWrapper />
        <div className="container-narrow mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-20">
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm font-medium text-muted-foreground mb-3 tracking-wider uppercase"
            >
              Hello, I'm
            </motion.p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Pratik <span className="gradient-text">Kattel</span>
            </h1>
            <div className="text-lg sm:text-xl mb-6 h-8">
              <TypingText />
            </div>
            <p className="text-muted-foreground max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Premier Full Stack App Developer & Flutter Developer in Nepal based in Itahari. Crafting high-velocity cross-platform mobile apps with Flutter and scalable backends with Django and Node.js.
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity glow-sm"
              >
                View Projects <HiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm glass border-border hover:border-primary/50 transition-colors"
              >
                Contact Me
              </Link>
              <a
                href="/cv/Pratik_Kattel_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm glass border-border hover:border-primary/50 transition-colors"
              >
                <HiDownload className="w-4 h-4" /> Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full opacity-30 blur-2xl" style={{ background: "linear-gradient(135deg, hsl(190 95% 50%), hsl(260 80% 60%))" }} />
              <img
                src="/pratik.png"
                alt="Pratik Kattel — Full Stack Flutter Developer in Nepal"
                width={280}
                height={280}
                className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full object-cover ring-2 ring-primary/30 animate-float"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights / Strengths */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {/* Key Achievements Spotlight */}
          <AnimatedSection>
            <div className="glass gradient-border rounded-2xl p-6 sm:p-8 mb-16 bg-gradient-to-r from-card/80 via-primary/[0.04] to-card/80">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Recent Honors & Milestones
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                    Award-Winning Developer & Scholar
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                    <strong className="text-foreground">Grand Winner</strong> at MBMBC IdeaX Hackathon 2026 (1st Place / 140 teams) and <strong className="text-foreground">AAA Scholarship Recipient 2026</strong> at Itahari International College.
                  </p>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity glow-sm whitespace-nowrap"
                >
                  View Achievement Photos <HiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Full Stack App & <span className="gradient-text">Flutter Developer in Nepal</span>
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl mx-auto">
                Ranked among proactive Flutter developers in Nepal, engineering end-to-end mobile applications and robust backends from Itahari to global production environments.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <AnimatedSection key={h.title} delay={i * 0.1}>
                <div className="glass gradient-border rounded-xl p-6 text-center hover:-translate-y-1 transition-transform h-full flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                      {h.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{h.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding pt-0">
        <div className="container-narrow mx-auto">
          <AnimatedSection>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Featured <span className="gradient-text">Projects</span>
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Cross-platform mobile applications and full-stack systems.
                </p>
              </div>
              <Link href="/projects" className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <HiArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.1}>
                <div className="glass gradient-border rounded-xl p-6 hover:-translate-y-2 transition-transform duration-300">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary">{t}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Stats */}
      <section className="section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              GitHub <span className="gradient-text">Activity</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <a href="https://github.com/Pratik-Kattel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm glass border-border hover:border-primary/50 transition-colors">
              <FaGithub className="w-5 h-5" /> View GitHub Profile
            </a>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
