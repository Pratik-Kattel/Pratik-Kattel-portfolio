import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ResumeView from "@/components/ResumeView";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "ATS Web Resume & Curriculum Vitae",
  description:
    "ATS-compliant web resume of Pratik Kattel — Chief Administrative Officer (CAO) and Full Stack Engineer. View qualifications, Tech Trendo experience, and download PDF CV.",
  keywords: [
    "Pratik Kattel Resume",
    "Pratik Kattel CV",
    "Flutter Developer Resume",
    "Full Stack Engineer CV",
    "Chief Administrative Officer CV",
  ],
};

export default function ResumePage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
              <FileText className="w-3.5 h-3.5" />
              Curriculum Vitae
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-3">
              Web <span className="gradient-text">Resume</span>
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Printer-friendly and ATS-optimized breakdown of experience, education, and technical capabilities.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <ResumeView />
        </AnimatedSection>
      </div>
    </div>
  );
}
