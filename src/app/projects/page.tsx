import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Featured Software Projects & Cross-Platform Mobile Apps",
  description:
    "Explore projects engineered by Pratik Kattel — including BolChal AI chatbot with Gemini API, LearnLoop platform, GharKhoj property finder, and enterprise dashboards.",
  keywords: [
    "Pratik Kattel Projects",
    "Flutter Apps Portfolio",
    "Gemini AI Chatbot Flutter",
    "Full Stack Web Apps",
    "LearnLoop App",
    "GharKhoj App",
    "Mobile App Showcase",
  ],
};

export default function ProjectsPage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-12">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Production & Open Source Work
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              A curated catalog of cross-platform mobile apps, backend APIs, and enterprise coordination platforms.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <ProjectsShowcase />
        </AnimatedSection>
      </div>
    </div>
  );
}
