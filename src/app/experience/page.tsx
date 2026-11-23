import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import RecruiterMatchTool from "@/components/RecruiterMatchTool";
import Link from "next/link";
import { HiDownload, HiBriefcase } from "react-icons/hi";
import { Send, Award, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Work Experience & Chief Administrative Officer Journey",
  description:
    "Explore the work experience and rapid promotion timeline of Pratik Kattel at Tech Trendo — from Flutter Developer Intern to Full Stack Engineer to Chief Administrative Officer (CAO).",
  keywords: [
    "Pratik Kattel Work Experience",
    "Chief Administrative Officer Tech Trendo",
    "Full Stack Engineer Tech Trendo",
    "Flutter Developer Experience",
    "Django Developer Experience",
    "Software Engineering Leadership Nepal",
  ],
};

export default function ExperiencePage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-16">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              Verified Career Milestones
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              Work <span className="gradient-text">Experience</span> & Leadership
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              A comprehensive chronicle of technical contributions, full-stack architectures, and rapid organizational promotions at Tech Trendo.
            </p>
          </div>
        </AnimatedSection>

        {/* Promotion Highlights Card */}
        <AnimatedSection>
          <div className="glass gradient-border rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-card/80 via-primary/[0.05] to-card/80 border border-primary/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Demonstrated Excellence & Growth
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                  2x Rapid Internal Promotions in 6 Months
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                  Progressed swiftly from <strong className="text-foreground">Flutter Developer Intern</strong> to <strong className="text-foreground">Full Stack Engineer</strong> (handling Flutter & Django production systems) and elevated to <strong className="text-foreground">Chief Administrative Officer (CAO)</strong> to steer administrative operations and cross-team coordination.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
                >
                  <Send className="w-4 h-4" /> Inquire About Availability
                </Link>
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
                >
                  <HiDownload className="w-4 h-4" /> Download CV
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Main Experience Timeline */}
        <AnimatedSection>
          <ExperienceTimeline />
        </AnimatedSection>

        {/* Recruiter Suitability Tool */}
        <AnimatedSection>
          <RecruiterMatchTool />
        </AnimatedSection>

        {/* What This Means for Hiring Teams */}
        <AnimatedSection>
          <div className="glass rounded-2xl p-6 sm:p-10 border border-border/80">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-6 text-center">
              What Pratik Brings to Your Organization
            </h3>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-secondary/40 border border-border/60 space-y-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <h4 className="text-base font-bold text-foreground">Full-Stack Versatility</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Deep hands-on capability across mobile (Flutter/Dart), backend microservices (Django/Python, Node.js), and relational & document databases.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-secondary/40 border border-border/60 space-y-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <h4 className="text-base font-bold text-foreground">Proven Ownership</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Earned two promotions within months by consistently delivering production-grade code, unblocking team members, and taking full technical accountability.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-secondary/40 border border-border/60 space-y-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <h4 className="text-base font-bold text-foreground">Operational & Tech Alignment</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  As CAO, understands business KPIs, stakeholder priorities, and engineering velocity to ensure products deliver actual revenue and user satisfaction.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/50 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline"
              >
                Schedule an introductory call with Pratik <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
