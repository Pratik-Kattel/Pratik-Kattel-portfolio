"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { HiDownload, HiAcademicCap, HiCode, HiLightBulb, HiDeviceMobile } from "react-icons/hi";
import { HiBriefcase } from "react-icons/hi2";
import { Trophy, Award } from "lucide-react";
import AchievementImage from "@/components/ImageModal";

const timeline = [
  { year: "2023", title: "First Lines of Code", desc: "Took the first step into the world of programming, exploring the fundamentals and sparking a lasting curiosity." },
  { year: "2024", title: "Got Serious About Development", desc: "Shifted from casual learning to dedicated practice — diving deeper into problem-solving and building real skills." },
  { year: "2025", title: "Discovered Flutter", desc: "Found the perfect framework for building beautiful cross-platform apps and committed to mastering it." },
  { year: "2026", title: "Building & Shipping Projects", desc: "Turning ideas into real applications — from AI chatbots to full-stack platforms — and continuing to grow every day." },
];

const goals = [
  { icon: <HiCode className="w-6 h-6" />, title: "Full-Stack Mastery", desc: "Become proficient in advanced architectures and system design." },
  { icon: <HiAcademicCap className="w-6 h-6" />, title: "Continuous Learning", desc: "Stay updated with emerging technologies and best practices." },
  { icon: <HiLightBulb className="w-6 h-6" />, title: "Impactful Products", desc: "Build products that solve real problems for people in Nepal and beyond." },
];

const education = [
  {
    degree: "BSc (Hons) Computing",
    institution: "Itahari International College",
    period: "Expected 2027",
    desc: "Focusing on software engineering, distributed systems, database architectures, and full-stack application development.",
  },
  {
    degree: "+2 Management",
    institution: "Vishwa Adarsha School",
    period: "2024",
    desc: "Completed higher secondary education in management.",
  },
];

const achievements = [
  {
    icon: <Trophy className="w-7 h-7 text-amber-400" />,
    title: "Grand Winner — MBMBC IdeaX Hackathon 2026",
    subtitle: "1st Place Winner out of 140 Teams Across Nepal",
    desc: "Competed among 140 registered teams, with top 20 selected for the 48-hour physical hackathon in Kathmandu. Through intense teamwork, rapid coding, and real-time execution, our team secured 1st place and took home the Grand Trophy.",
    tags: ["Grand Winner 2026", "MBMBC IdeaX Hackathon", "48-Hour Hackathon", "National Hackathon", "1st Place"],
    photos: [
      { src: "/achievements/ideax_hackathon_photo_1.jpg", alt: "Grand Winner MBMBC IdeaX Hackathon 2026 — Team with Trophy on Stage" },
      { src: "/achievements/ideax_hackathon_photo_2.jpg", alt: "MBMBC IdeaX Hackathon 2026 — Team & Mentors Celebration" },
      { src: "/achievements/ideax_hackathon_photo_5.jpg", alt: "IdeaX Hackathon 2026 — Winner Certificate and Trophy" },
    ],
  },
  {
    icon: <Award className="w-7 h-7 text-primary" />,
    title: "AAA Scholarship Recipient 2026 — Itahari International College (IIC)",
    subtitle: "Merit & Academic Excellence Award",
    desc: "Honored with the prestigious AAA Scholarship at Itahari International College (IIC) in recognition of academic dedication, technical achievement, and leadership as a BSc (Hons) Computing student.",
    tags: ["AAA Scholarship Recipient 2026", "Itahari International College (IIC)", "Academic Excellence", "BSc (Hons) Computing"],
    photos: [
      { src: "/achievements/scholarship_photo_2.jpg", alt: "AAA Scholarship 2026 Felicitation at Itahari International College" },
      { src: "/achievements/scholarship_photo_3.jpg", alt: "AAA Scholarship 2026 Award Ceremony at IIC" },
    ],
  },
];

const experience = [
  {
    role: "Chief Administrative Officer",
    company: "Tech Trendo",
    period: "Oct 2026 — Present",
    icon: <HiBriefcase className="w-6 h-6 sm:w-7 sm:h-7" />,
    desc: "Promoted from Full Stack Engineer to CAO, taking on broader leadership responsibilities in administration, operations, and organizational coordination.",
    tags: ["Leadership", "Operations", "Coordination", "Present"],
  },
  {
    role: "Full Stack Engineer",
    company: "Tech Trendo",
    period: "Sep 2026 — Oct 2026",
    icon: <HiCode className="w-6 h-6 sm:w-7 sm:h-7" />,
    desc: "Developed and maintained full-stack applications, APIs, databases, and user interfaces.",
    tags: ["Flutter", "Django", "Python", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    role: "Flutter Developer",
    company: "Tech Trendo",
    period: "Jun 2026 — Sep 2026",
    icon: <HiDeviceMobile className="w-6 h-6 sm:w-7 sm:h-7" />,
    desc: "Mobile Application Development with Flutter and Dart — built responsive mobile interfaces, API integrations, and local caching. Promoted to Full Stack Engineer after this role.",
    tags: ["Mobile Application Development", "Flutter", "Dart", "Git"],
  },
];

export default function About() {
  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="container-narrow mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row items-center gap-10 mb-20">
            <AnimatedSection>
              <motion.div whileHover={{ scale: 1.03 }} className="relative flex-shrink-0">
                <div className="absolute -inset-3 rounded-2xl opacity-20 blur-xl" style={{ background: "linear-gradient(135deg, hsl(190 95% 50%), hsl(260 80% 60%))" }} />
                <img
                  src="/pratik.png"
                  alt="Pratik Kattel"
                  loading="lazy"
                  width={300}
                  height={300}
                  className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-2xl object-cover ring-2 ring-primary/20"
                />
              </motion.div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                  About <span className="gradient-text">Me</span>
                </h1>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I am an award-winning Full Stack Flutter Developer and Full Stack App Developer based in Itahari (Sundarharaincha-Morang), Nepal, who also builds scalable backends in Django and Node.js.
                  I work at Tech Trendo, where I started as a Flutter developer and became Chief Administrative Officer. I am finishing my BSc (Hons) in Computing at Itahari International College.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Proud recipient of the <strong className="text-foreground">AAA Scholarship 2026 at IIC</strong> and Grand Winner of the <strong className="text-foreground">MBMBC IdeaX Hackathon 2026</strong>. Passionate about building cross-platform mobile apps that are fast, clean, and reliable.
                </p>
                <a
                  href="/cv/Pratik_Kattel_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <HiDownload className="w-4 h-4" /> Download CV
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Timeline */}
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">
              My <span className="gradient-text">Journey</span>
            </h2>
          </AnimatedSection>
          <div className="relative max-w-2xl mx-auto mb-20">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-border" />
            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.1}>
                <div className={`relative flex items-start gap-6 mb-10 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                  <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-1.5 ring-4 ring-background" />
                  <div className={`ml-10 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                    <span className="text-xs font-semibold text-primary">{item.year}</span>
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Education Section */}
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">
              <span className="gradient-text">Education</span>
            </h2>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto space-y-6 mb-20">
            {education.map((edu, i) => (
              <AnimatedSection key={edu.degree} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass gradient-border rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5"
                >
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary">
                      <HiAcademicCap className="w-7 h-7" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                      <span className="text-xs font-semibold text-primary">{edu.period}</span>
                    </div>
                    <p className="text-sm font-medium gradient-text mb-2">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{edu.desc}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Honors & Achievements Section */}
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 text-center">
              Honors & <span className="gradient-text">Achievements</span>
            </h2>
            <p className="text-sm text-muted-foreground text-center mb-10 max-w-xl mx-auto">
              Recognized for technical excellence, hackathon performance, and academic diligence.
            </p>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto space-y-8 mb-20">
            {achievements.map((ach, i) => (
              <AnimatedSection key={ach.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="glass gradient-border rounded-xl p-6 sm:p-8 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {ach.icon}
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-foreground">{ach.title}</h3>
                        <p className="text-xs font-semibold text-primary">{ach.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {ach.desc}
                  </p>

                  {/* Photo Gallery Grid */}
                  <div className={`grid gap-3 pt-2 ${ach.photos.length === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-3"}`}>
                    {ach.photos.map((photo, pIdx) => (
                      <AchievementImage
                        key={pIdx}
                        src={photo.src}
                        alt={photo.alt}
                        aspect={ach.photos.length === 2 ? "aspect-[4/3]" : "aspect-[3/4] sm:aspect-[4/3]"}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {ach.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Goals */}
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">
              Career <span className="gradient-text">Goals</span>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {goals.map((g, i) => (
              <AnimatedSection key={g.title} delay={i * 0.1}>
                <div className="glass gradient-border rounded-xl p-6 text-center hover:-translate-y-1 transition-transform h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                    {g.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{g.title}</h3>
                  <p className="text-sm text-muted-foreground">{g.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Work Experience */}
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto space-y-6">
            {experience.map((exp, i) => (
              <AnimatedSection key={exp.role + exp.period} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass gradient-border rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5"
                >
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      {exp.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                      <span className="text-xs font-semibold text-primary">{exp.period}</span>
                    </div>
                    <p className="text-sm font-medium gradient-text mb-3">{exp.company}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exp.desc}</p>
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
        </div>
      </section>
    </PageTransition>
  );
}
