import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Hire Pratik Kattel — Recruiter Fast-Track",
  description:
    "Get in touch with Pratik Kattel for full-time job opportunities, mobile app engineering, or executive leadership consulting. Immediate response via email or WhatsApp.",
  keywords: [
    "Contact Pratik Kattel",
    "Hire Pratik Kattel",
    "Hire Flutter Developer Nepal",
    "Full Stack Engineer Contact",
    "Tech Trendo CAO Contact",
  ],
};

export default function ContactPage() {
  return (
    <div className="section-padding pt-28 sm:pt-32">
      <div className="container-narrow mx-auto space-y-12">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
              <Mail className="w-3.5 h-3.5" />
              Direct Communication
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Have a full-time position, contract project, or technical inquiry? Reach out directly via the channels below.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <ContactForm />
        </AnimatedSection>
      </div>
    </div>
  );
}
