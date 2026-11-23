import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import SkillCard from "@/components/SkillCard";
import RecruiterMatchTool from "@/components/RecruiterMatchTool";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { Cpu, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Technical Skills Matrix & Executive Competencies",
  description:
    "Comprehensive skills overview of Pratik Kattel — Flutter, Dart, Django, Python, Node.js, Next.js, PostgreSQL, MongoDB, REST APIs, and Chief Administrative Officer leadership.",
  keywords: [
    "Pratik Kattel Skills",
    "Flutter Skills",
    "Dart Programming",
    "Django Python Developer",
    "Node.js Backend",
    "PostgreSQL",
    "Mobile Architecture",
    "Technical Operations CAO",
  ],
};

export default function SkillsPage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-16">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
              <Cpu className="w-3.5 h-3.5" />
              Technical Stack & Governance
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              Skills & <span className="gradient-text">Technologies</span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Specialized tools, programming languages, backend frameworks, and executive methodologies applied across production applications and corporate operations.
            </p>
          </div>
        </AnimatedSection>

        {/* Interactive Recruiter Matcher */}
        <AnimatedSection>
          <RecruiterMatchTool />
        </AnimatedSection>

        {/* Skills by Category */}
        <div className="space-y-12">
          {SKILL_CATEGORIES.map((cat, catIdx) => (
            <AnimatedSection key={cat.title} delay={catIdx * 0.08}>
              <div className="space-y-4">
                <div className="border-b border-border/60 pb-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {cat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    {cat.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.skills.map((skill, skillIdx) => (
                    <SkillCard
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      highlight={skill.highlight}
                      yearsOrProjects={skill.yearsOrProjects}
                      index={skillIdx}
                    />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
