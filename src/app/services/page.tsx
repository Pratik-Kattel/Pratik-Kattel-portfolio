"use client";

import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowRight, HiDownload } from "react-icons/hi";
import {
  SiFlutter,
  SiNodedotjs,
  SiDjango,
  SiPython,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";
import { Smartphone, Server, Cpu, ShieldCheck, ChevronDown, Check } from "lucide-react";

const services = [
  {
    icon: <Smartphone className="w-7 h-7" />,
    title: "Cross-Platform Flutter Development",
    subtitle: "iOS & Android Mobile Applications",
    desc: "Building pixel-perfect, high-performance mobile apps for iOS and Android using Flutter and Dart. From custom animations and responsive UI/UX to local caching, push notifications, and Google Maps integration.",
    features: [
      "Single codebase for iOS & Android with native 60/120fps performance",
      "Robust state management (Provider, Riverpod, Bloc)",
      "Offline-first local databases (Hive, SQLite, Shared Preferences)",
      "Third-party integrations: Payment gateways, Geolocation, Camera, Auth",
    ],
    tags: ["Flutter", "Dart", "iOS", "Android", "Mobile UI/UX"],
  },
  {
    icon: <Server className="w-7 h-7" />,
    title: "Full Stack Backend & API Engineering",
    subtitle: "Scalable Backends with Django & Node.js",
    desc: "Architecting reliable, production-grade backends, RESTful APIs, and microservices that power mobile and web clients with fast response times and strict security.",
    features: [
      "RESTful API design with Django REST Framework (Python) & Express (Node.js)",
      "Database schema modeling with PostgreSQL and MongoDB",
      "Secure authentication: JWT tokens, OTP email verification, OAuth",
      "Clean architecture, API documentation, and automated testing",
    ],
    tags: ["Django", "Python", "Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    icon: <Cpu className="w-7 h-7" />,
    title: "AI Integration & Conversational Apps",
    subtitle: "Gemini API & LLM Solutions",
    desc: "Integrating state-of-the-art Artificial Intelligence into mobile and full-stack web applications, such as conversational chatbots, automated data processing, and contextual search.",
    features: [
      "Google Gemini API integration with streaming conversational responses",
      "Context-aware chatbots tailored for regional (Nepal) and global users",
      "Prompt engineering and secure API proxy backends",
      "Intelligent text analysis and automation workflows",
    ],
    tags: ["Google Gemini API", "LLMs", "AI Chatbots", "Python", "Prompt Engineering"],
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Technical Operations & Leadership",
    subtitle: "Chief Administrative Officer (CAO) Experience",
    desc: "Bridging business vision with engineering execution. Drawing from experience as CAO at Tech Trendo to lead sprint roadmaps, enforce quality assurance, and unblock cross-functional teams.",
    features: [
      "End-to-end technical project delivery from requirements to deployment",
      "Code review standards, Git workflows, and CI/CD pipelines",
      "Cross-departmental coordination between designers, engineers, and stakeholders",
      "Resource allocation, timeline estimation, and risk mitigation",
    ],
    tags: ["Team Leadership", "Operations", "Project Delivery", "Agile/Scrum"],
  },
];

const faqs = [
  {
    q: "Why hire a Full Stack Flutter Developer in Nepal?",
    a: "Hiring a full stack Flutter developer like Pratik Kattel gives you an engineer who can own your product end-to-end — from crafting fluid iOS and Android mobile frontends with Flutter to architecting secure backends and databases with Django or Node.js. You get seamless coordination, faster feature rollouts, and lower development overhead.",
  },
  {
    q: "Who is the top full stack app developer in Nepal for startups and scaling businesses?",
    a: "Pratik Kattel is recognized as a premier full stack app developer in Nepal, building production-ready iOS and Android mobile apps in Flutter and high-throughput backends in Django and Node.js. His leadership as Chief Administrative Officer (CAO) at Tech Trendo and Grand Winner title at MBMBC IdeaX Hackathon 2026 ensure technical precision and business alignment.",
  },
  {
    q: "Where can companies find and hire leading Flutter developers in Nepal?",
    a: "Companies can hire premier Flutter developers in Nepal directly through professional portfolios and verified GitHub repositories. Pratik Kattel is available for full-time remote engineering, specialized mobile app contracts, and full-stack backend development.",
  },
  {
    q: "Can you build both the mobile application and the backend server?",
    a: "Yes! As a full-stack engineer, I specialize in developing complete solutions: client-side mobile apps in Flutter/Dart, backend servers in Python (Django) or JavaScript/TypeScript (Node.js/Express), relational and NoSQL databases (PostgreSQL/MongoDB), and cloud deployment.",
  },
  {
    q: "Are you available for full-time roles, contracts, and remote work?",
    a: "Yes. I am based in Itahari, Nepal and collaborate seamlessly with international teams across time zones (US, Europe, Asia). I am available for full-time remote engineering positions, high-impact contracts, and consultative roles.",
  },
  {
    q: "What makes your Flutter mobile development stand out?",
    a: "I prioritize clean code architecture, modular component design, smooth animations, and bulletproof state management. Having shipped AI chatbots (BolChal), learning platforms (Learn Loop), and geolocation property finder apps (GharKhoj), I deliver production-ready apps that pass App Store and Google Play guidelines.",
  },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="container-narrow mx-auto">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Services & <span className="gradient-text">Expertise</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Full Stack Flutter Developer from Nepal offering high-quality cross-platform mobile engineering, backend architectures, and technical leadership.
              </p>
            </div>
          </AnimatedSection>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {services.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <div className="glass gradient-border rounded-xl p-6 sm:p-8 flex flex-col justify-between h-full hover:-translate-y-1 transition-transform">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-5">
                      {s.icon}
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-1">{s.title}</h2>
                    <p className="text-xs font-semibold text-primary mb-3">{s.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.desc}</p>

                    <ul className="space-y-2 mb-6">
                      {s.features.map((f, fIdx) => (
                        <li key={fIdx} className="text-xs sm:text-sm text-foreground/90 flex items-start gap-2">
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                    {s.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Working With Me / Q&A Section */}
          <AnimatedSection>
            <div className="max-w-3xl mx-auto mb-20">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                  Working With <span className="gradient-text">Me</span>
                </h2>
                <p className="text-sm text-muted-foreground">
                  Key details on full-stack workflow, project delivery, and remote collaboration.
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="glass gradient-border rounded-xl p-5 cursor-pointer transition-colors"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-base font-semibold text-foreground">{faq.q}</h3>
                        <ChevronDown
                          className={`w-5 h-5 text-primary transition-transform duration-200 flex-shrink-0 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.2 }}
                          className="text-sm text-muted-foreground mt-3 leading-relaxed pt-2 border-t border-border/40"
                        >
                          {faq.a}
                        </motion.p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          {/* CTA Box */}
          <AnimatedSection>
            <div className="glass gradient-border rounded-xl p-8 text-center max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                Ready to Start Your Project?
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Let's discuss how we can build your next cross-platform mobile application or full-stack web platform.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity glow-sm"
                >
                  Get In Touch <HiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm glass border-border hover:border-primary/50 transition-colors"
                >
                  View My Projects
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
