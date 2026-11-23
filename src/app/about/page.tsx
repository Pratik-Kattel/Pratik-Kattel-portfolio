import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiDownload, HiAcademicCap, HiCode, HiLightBulb, HiBriefcase } from "react-icons/hi";
import { ArrowRight, UserCheck, Compass, Heart } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "About Pratik Kattel — Background, Leadership & Philosophy",
  description:
    "Learn more about Pratik Kattel — Chief Administrative Officer at Tech Trendo and Full Stack Engineer from Nepal. Discover his programming journey, leadership philosophy, and vision.",
  keywords: [
    "About Pratik Kattel",
    "Pratik Kattel Nepal",
    "Chief Administrative Officer Profile",
    "Flutter Engineer Story",
  ],
};

const timeline = [
  {
    year: "2023",
    title: "First Lines of Code",
    desc: "Took the first steps into the programming universe, building foundational literacy in logic, web basics, and software design.",
  },
  {
    year: "2024",
    title: "Dedicated Problem Solving",
    desc: "Shifted into rigorous daily development — exploring full-stack web technologies, algorithms, and database systems.",
  },
  {
    year: "2025",
    title: "Discovered Flutter & Mobile Engineering",
    desc: "Fell in love with cross-platform mobile engineering with Flutter and Dart, building real-world fluid applications.",
  },
  {
    year: "2026",
    title: "Tech Trendo & Rapid Elevation to CAO",
    desc: "Joined Tech Trendo as a Flutter Developer Intern, promoted to Full Stack Engineer (Flutter & Django), and rapidly elevated to Chief Administrative Officer (CAO) to lead operations and engineering governance.",
  },
];

const goals = [
  {
    icon: <HiCode className="w-6 h-6" />,
    title: "Full-Stack Excellence",
    desc: "Building clean, resilient, self-healing architectures across mobile apps, backend microservices, and modern web frameworks.",
  },
  {
    icon: <HiAcademicCap className="w-6 h-6" />,
    title: "Executive & Team Leadership",
    desc: "Empowering engineering teams, streamlining operational coordination, and fostering high velocity delivery culture.",
  },
  {
    icon: <HiLightBulb className="w-6 h-6" />,
    title: "Global Impact from Nepal",
    desc: "Developing software solutions that solve genuine user problems locally in Nepal and globally across borders.",
  },
];

export default function AboutPage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-16">
        {/* Header Bio */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            <div className="relative flex-shrink-0">
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(190 95% 50%), hsl(260 80% 60%))",
                }}
              />
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-3xl overflow-hidden ring-2 ring-primary/30 p-1 bg-background/50">
                <Image
                  src="/images/pratik.png"
                  alt="Pratik Kattel"
                  fill
                  sizes="(max-width: 640px) 240px, 288px"
                  priority
                  className="object-cover rounded-3xl"
                />
              </div>
            </div>

            <div className="space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                <UserCheck className="w-3.5 h-3.5" />
                Meet Pratik Kattel
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
                About <span className="gradient-text">Me</span>
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                I'm <strong className="text-foreground">Pratik Kattel</strong>, a software engineer and executive leader based in Kathmandu, Nepal. Currently serving as the <strong className="text-foreground">Chief Administrative Officer (CAO)</strong> at <span className="text-primary font-semibold">Tech Trendo</span>, I blend deep hands-on technical craftsmanship with administrative governance.
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                My technical heartbeat lies in <strong className="text-foreground">Flutter</strong> for native-speed cross-platform mobile apps, and robust backends powered by <strong className="text-foreground">Django & Node.js</strong>. My operational mindset ensures projects don't just stay in code repositories — they launch, scale, and deliver business value.
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
                >
                  <HiDownload className="w-4 h-4" /> Download Resume
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm glass border-border hover:border-primary/50 text-foreground transition-all"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Journey Timeline */}
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2">
              My <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              From writing foundational code to executive leadership in 2026.
            </p>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-cyan-400 to-border" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-4 sm:left-1/2 w-3.5 h-3.5 rounded-full bg-primary -translate-x-1.5 mt-1.5 ring-4 ring-background shadow-[0_0_10px_hsl(var(--primary))]" />
                  <div
                    className={`ml-10 sm:ml-0 sm:w-1/2 ${
                      i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"
                    }`}
                  >
                    <span className="text-xs font-bold text-primary font-mono block mb-0.5">
                      {item.year}
                    </span>
                    <h3 className="text-base font-bold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Career Goals */}
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2">
              Core Principles & <span className="gradient-text">Goals</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              What drives my commitment to code, team culture, and operations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {goals.map((g) => (
              <div
                key={g.title}
                className="glass gradient-border rounded-xl p-6 text-center hover:-translate-y-1 transition-all"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                  {g.icon}
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{g.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Experience Preview */}
        <AnimatedSection>
          <div className="border-t border-border/60 pt-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  Current Role: <span className="gradient-text">Tech Trendo</span>
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Promoted from Intern to Full Stack Engineer to Chief Administrative Officer.
                </p>
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline"
              >
                Explore Full Experience Page <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <ExperienceTimeline compact />
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
