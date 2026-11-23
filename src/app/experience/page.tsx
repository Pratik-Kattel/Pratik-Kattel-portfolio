"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiDownload, HiArrowRight } from "react-icons/hi";
import { HiBriefcase } from "react-icons/hi2";
import { CheckCircle2 } from "lucide-react";

const experiences = [
  {
    role: "Chief Administrative Officer",
    company: "Tech Trendo",
    period: "Oct 2026 — Present · 2 mos",
    location: "Asia · On-site",
    status: "Present",
    desc: "Promoted from Full Stack Engineer to CAO, taking on broader leadership responsibilities in administration, operations, and organizational coordination.",
    highlights: [
      "Leading technical administration, operational roadmaps, and cross-team organizational coordination.",
      "Bridging full-stack engineering deliverables with executive goals and client milestones.",
      "Overseeing agile development standards, quality assurance frameworks, and software delivery.",
    ],
    tags: ["Executive Leadership", "Technical Operations", "Organizational Coordination", "Present"],
  },
  {
    role: "Full Stack Engineer",
    company: "Tech Trendo",
    period: "Sep 2026 — Oct 2026 · 2 mos",
    location: "Asia · On-site",
    status: "Promoted",
    desc: "Developed and maintained full-stack applications, APIs, databases, and user interfaces.",
    highlights: [
      "Engineered scalable full-stack web and mobile systems utilizing Flutter, Django, and Node.js.",
      "Designed secure RESTful APIs, database schemas in PostgreSQL & MongoDB, and authentication workflows.",
      "Built fluid, responsive user interfaces and integrated complex third-party services.",
    ],
    tags: ["Flutter", "Django", "Python", "Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    role: "Flutter Developer",
    company: "Tech Trendo",
    period: "Jun 2026 — Sep 2026 · 4 mos",
    location: "Asia · On-site",
    status: "Internship",
    desc: "Mobile Application Development",
    highlights: [
      "Engineered feature-complete cross-platform mobile apps for Android and iOS using Flutter and Dart.",
      "Implemented state management, animations, local caching, and seamless backend API consumption.",
      "Demonstrated rapid execution and engineering ownership, leading directly to a full-time promotion.",
    ],
    tags: ["Mobile Application Development", "Flutter", "Dart", "State Management", "Git"],
  },
];

export default function ExperiencePage() {
  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="container-narrow mx-auto">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Work <span className="gradient-text">Experience</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                My career trajectory at Tech Trendo as a Full Stack Flutter Developer in Nepal — progressing from Flutter Developer Intern to Full Stack Engineer and Chief Administrative Officer (CAO).
              </p>
            </div>
          </AnimatedSection>

          {/* Experience Cards */}
          <div className="max-w-3xl mx-auto space-y-6 mb-20">
            {experiences.map((exp, i) => (
              <AnimatedSection key={exp.role + exp.period} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass gradient-border rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5"
                >
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary">
                      <HiBriefcase className="w-7 h-7" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-semibold text-foreground">{exp.role}</h2>
                        {exp.status === "Present" && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            Present
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-primary">{exp.period}</span>
                    </div>
                    <p className="text-sm font-medium gradient-text mb-2">{exp.company} • {exp.location}</p>
                    <p className="text-sm text-foreground/90 font-medium leading-relaxed mb-3">{exp.desc}</p>
                    
                    <ul className="space-y-1.5 mb-4">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* CTA Box */}
          <AnimatedSection>
            <div className="glass gradient-border rounded-xl p-8 text-center max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                Need a Full Stack Flutter Developer in Nepal?
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Whether you need a high-performance cross-platform mobile app, scalable backend architecture with Django or Node.js, or technical leadership, let's connect.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity glow-sm"
                >
                  Contact Me <HiArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/cv/Pratik_Kattel_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm glass border-border hover:border-primary/50 transition-colors"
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
