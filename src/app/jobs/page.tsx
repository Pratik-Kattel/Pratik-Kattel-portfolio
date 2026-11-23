import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import JobSearchPortal from "@/components/JobSearchPortal";
import { Globe, Briefcase, Sparkles, Send } from "lucide-react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Tech Job Search, Career Radar & Recruiter Portal",
  description:
    "Explore open tech developer jobs in Flutter, Django, and Full-Stack development. Search curated remote opportunities or submit open job vacancies directly to Pratik Kattel.",
  keywords: [
    "Tech Job Search",
    "Flutter Developer Jobs",
    "Remote Flutter Jobs",
    "Django Developer Jobs",
    "Full Stack Engineer Remote",
    "Hire Flutter Developer Nepal",
    "Software Engineer Career Radar",
    "Pratik Kattel Jobs",
  ],
};

export default function JobsPage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-12">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Actively Interviewing & Exploring Opportunities
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              Career <span className="gradient-text">Radar</span> & Job Search Hub
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Designed for both recruiters seeking high-performing talent and developers exploring new opportunities. Search active remote jobs or fast-track an interview invitation for Pratik.
            </p>
          </div>
        </AnimatedSection>

        {/* Recruiter Quick Outreach Notice */}
        <AnimatedSection>
          <div className="p-4 sm:p-5 rounded-xl bg-primary/[0.05] border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm">
                <strong className="text-foreground">Recruiters & Engineering Leaders:</strong>{" "}
                <span className="text-muted-foreground">
                  Pratik is currently open to Senior Mobile (Flutter), Full Stack (Django/Node), and Technical Management roles.
                </span>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap flex-shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Direct Inquiry
            </Link>
          </div>
        </AnimatedSection>

        {/* Interactive Job Search Engine */}
        <AnimatedSection>
          <JobSearchPortal />
        </AnimatedSection>
      </div>
    </div>
  );
}
