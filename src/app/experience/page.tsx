"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiDownload, HiArrowRight, HiCode, HiDeviceMobile, HiGlobeAlt, HiTrendingUp } from "react-icons/hi";
import { HiBriefcase } from "react-icons/hi2";
import { CheckCircle2, Layers, Server, Smartphone } from "lucide-react";

const stats = [
  {
    icon: <HiBriefcase className="w-5 h-5 text-primary" />,
    label: "Current Role",
    value: "Chief Administrative Officer",
    sub: "Tech Trendo (Asia · On-site)",
  },
  {
    icon: <HiTrendingUp className="w-5 h-5 text-primary" />,
    label: "Career Trajectory",
    value: "2x Promotions in 6 Months",
    sub: "Intern ➔ Full Stack ➔ CAO",
  },
  {
    icon: <HiCode className="w-5 h-5 text-primary" />,
    label: "Core Specialization",
    value: "Full Stack Flutter Developer",
    sub: "Flutter, Django, Node.js",
  },
  {
    icon: <HiGlobeAlt className="w-5 h-5 text-primary" />,
    label: "Location & Delivery",
    value: "Itahari, Nepal",
    sub: "On-site & Remote Global Delivery",
  },
];

const experiences = [
  {
    role: "Chief Administrative Officer",
    company: "Tech Trendo",
    period: "Oct 2026 — Present",
    location: "Asia · On-site",
    status: "Present",
    icon: <HiBriefcase className="w-6 h-6 sm:w-7 sm:h-7" />,
    desc: "Promoted from Full Stack Engineer to CAO, taking on broader leadership responsibilities in administration, operations, and organizational coordination.",
    highlights: [
      "Lead technical administration, organizational processes, and operational roadmaps across teams.",
      "Bridge day-to-day software engineering deliverables with executive goals, client deadlines, and business milestones.",
      "Oversee agile sprint planning, testing standards, code reviews, and software release cycles.",
      "Facilitate cross-functional collaboration between mobile developers, backend engineers, and stakeholders.",
    ],
    tags: ["Leadership", "Operations", "Coordination", "Agile Sprints", "Present"],
  },
  {
    role: "Full Stack Engineer",
    company: "Tech Trendo",
    period: "Sep 2026 — Oct 2026",
    location: "Asia · On-site",
    status: "Promoted",
    icon: <HiCode className="w-6 h-6 sm:w-7 sm:h-7" />,
    desc: "Developed and maintained full-stack applications, APIs, databases, and user interfaces.",
    highlights: [
      "Engineered full-stack applications and cross-platform mobile solutions using Flutter, Django, and Node.js.",
      "Designed robust RESTful APIs, authentication workflows (JWT, secure sessions), and business logic.",
      "Architected database schemas and optimized queries across PostgreSQL and MongoDB.",
      "Implemented responsive user interfaces and integrated third-party APIs and cloud services.",
    ],
    tags: ["Flutter", "Django", "Python", "Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    role: "Flutter Developer",
    company: "Tech Trendo",
    period: "Jun 2026 — Sep 2026",
    location: "Asia · On-site",
    status: "Internship",
    icon: <HiDeviceMobile className="w-6 h-6 sm:w-7 sm:h-7" />,
    desc: "Mobile Application Development",
    highlights: [
      "Built feature-rich Android and iOS mobile applications with Flutter and Dart.",
      "Architected scalable state management, smooth animations, and offline-first local caching.",
      "Connected client-side user interfaces with backend REST APIs and handled error states.",
      "Demonstrated rapid execution, leading to an immediate full-time promotion to Full Stack Engineer.",
    ],
    tags: ["Mobile Application Development", "Flutter", "Dart", "State Management", "Git"],
  },
];

const competencies = [
  {
    icon: <Smartphone className="w-6 h-6 text-primary" />,
    title: "Mobile Architecture (Flutter & Dart)",
    desc: "Single codebase delivering native 60fps performance on iOS & Android. Proficient in clean architecture, offline-first caching, push notifications, and device hardware integration.",
  },
  {
    icon: <Server className="w-6 h-6 text-primary" />,
    title: "Full-Stack Backends (Django & Node.js)",
    desc: "Developing production-grade RESTful APIs, secure authentication systems, and database schemas with PostgreSQL and MongoDB for low-latency client communication.",
  },
  {
    icon: <Layers className="w-6 h-6 text-primary" />,
    title: "Operational Leadership & Alignment",
    desc: "Applying CAO leadership to ensure engineering efforts directly drive business results, meeting client milestones with high code quality and clear team coordination.",
  },
];

export default function ExperiencePage() {
  return (
    <PageTransition>
      <section className="section-padding pt-28 min-h-screen">
        <div className="container-narrow mx-auto w-full">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Work <span className="gradient-text">Experience</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
                My career progression at Tech Trendo as a Full Stack Flutter Developer in Nepal — from Flutter Developer Intern to Full Stack Engineer and Chief Administrative Officer (CAO).
              </p>
            </div>
          </AnimatedSection>

          {/* Quick Stats Grid */}
          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  className="glass gradient-border rounded-xl p-5 flex items-start gap-4 hover:-translate-y-1 transition-transform"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-0.5">
                      {s.label}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                      {s.value}
                    </h3>
                    <p className="text-xs text-primary font-medium mt-0.5">{s.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Experience Cards - Wide Layout Covering Full Page */}
          <div className="w-full space-y-8 mb-20">
            {experiences.map((exp, i) => (
              <AnimatedSection key={exp.role + exp.period} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass gradient-border rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-300"
                >
                  <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    {/* Left Column: Role Details & Meta */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex-shrink-0 shadow-sm">
                          {exp.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                              {exp.role}
                            </h2>
                            {exp.status === "Present" && (
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                Present
                              </span>
                            )}
                            {exp.status === "Promoted" && (
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                                Promoted
                              </span>
                            )}
                            {exp.status === "Internship" && (
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                                Internship
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold gradient-text mt-0.5">
                            {exp.company} • {exp.location}
                          </p>
                        </div>
                      </div>

                      <div className="inline-block px-3 py-1 rounded-lg bg-secondary/60 border border-border/60 text-xs font-semibold text-primary">
                        {exp.period}
                      </div>

                      <div className="bg-secondary/30 rounded-xl p-4 border border-border/50">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                          Role Summary
                        </p>
                        <p className="text-sm text-foreground/90 font-medium leading-relaxed">
                          {exp.desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {exp.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Column: Key Deliverables & Achievements */}
                    <div className="lg:col-span-7 bg-card/40 rounded-xl p-5 sm:p-7 border border-border/60 space-y-4 h-full flex flex-col justify-between">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                          Key Deliverables & Responsibilities
                        </h3>
                        <ul className="space-y-3">
                          {exp.highlights.map((h, hIdx) => (
                            <li
                              key={hIdx}
                              className="text-xs sm:text-sm text-foreground/90 flex items-start gap-3"
                            >
                              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Organization: <strong className="text-foreground">{exp.company}</strong></span>
                        <span>Location: <strong className="text-foreground">{exp.location}</strong></span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Competencies Breakdown Section */}
          <AnimatedSection>
            <div className="mb-20">
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Engineering Capabilities
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1">
                  What I Bring to <span className="gradient-text">Your Team</span>
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto mt-2">
                  Combining cross-platform Flutter mobile development, scalable backend engineering, and technical leadership.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {competencies.map((c, idx) => (
                  <div
                    key={idx}
                    className="glass gradient-border rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                        {c.icon}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                        {c.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {c.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Wide CTA Box */}
          <AnimatedSection>
            <div className="glass gradient-border rounded-2xl p-8 sm:p-12 text-center w-full mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Need a Full Stack Flutter Developer in Nepal?
              </h2>
              <p className="text-sm text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Whether you need a high-performance cross-platform mobile app, scalable backend architecture with Django or Node.js, or technical leadership — let's connect and build something impactful.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity glow-sm"
                >
                  Contact Me <HiArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/cv/Pratik_Kattel_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-medium text-sm glass border-border hover:border-primary/50 transition-colors"
                >
                  <HiDownload className="w-4 h-4" /> Download CV
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}