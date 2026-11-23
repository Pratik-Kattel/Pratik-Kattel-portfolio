"use client";

import { useState, useRef, FormEvent, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Send, CheckCircle2, Sparkles, Mail, Phone, MapPin, Clock } from "lucide-react";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO } from "@/data/portfolioData";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const initialRole = searchParams?.get("targetRole") || searchParams?.get("role") || "";
  const initialMatch = searchParams?.get("match") || "";

  const [inquiryType, setInquiryType] = useState<string>(
    initialRole ? "Job Opportunity" : "Job Opportunity"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: initialRole
      ? `Job Opportunity: ${initialRole}`
      : initialMatch
      ? `Interview Opportunity (${initialMatch}% Match)`
      : "",
    message: initialRole
      ? `Hi Pratik,\n\nWe came across your portfolio and are interested in speaking with you regarding the ${initialRole} role.`
      : "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send via emailjs
      await emailjs.send(
        "service_o2asbp9",
        "template_zzeemra",
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company || "Not provided",
          inquiry_type: inquiryType,
          subject: formData.subject,
          message: formData.message,
        },
        "wiIB6_2RP8muwm1WP"
      );

      toast.success("Message sent! Pratik will get back to you within 24 hours.");
      setSuccess(true);
    } catch {
      // Fallback: open mailto
      const mailtoSubject = encodeURIComponent(`[${inquiryType}] ${formData.subject || "Portfolio Contact"}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nInquiry Type: ${inquiryType}\n\nMessage:\n${formData.message}`
      );
      window.open(`mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`, "_blank");
      toast.info("Opening email client as backup. Thanks for reaching out!");
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-10">
      {/* Contact Channels */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 rounded-2xl glass border border-primary/20 space-y-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Immediate Response Guaranteed
            </span>
          </div>

          <h3 className="text-xl font-bold text-foreground">
            Let's Discuss Your Role or Project
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            I am actively considering high-impact full-time engineering and executive leadership roles, as well as select contract engagements.
          </p>

          <div className="pt-2 space-y-3 text-xs sm:text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Response time: Usually within 2 to 4 hours</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Kathmandu, Nepal (Open to Remote Worldwide & Relocation)</span>
            </div>
          </div>
        </div>

        {/* Quick Click Channels */}
        <div className="space-y-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center justify-between p-4 rounded-xl glass border border-border/70 hover:border-primary/50 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Direct Email</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground">{PERSONAL_INFO.email}</p>
              </div>
            </div>
            <span className="text-xs text-primary font-medium">Send Email →</span>
          </a>

          <a
            href={PERSONAL_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-xl glass border border-border/70 hover:border-emerald-500/50 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FaWhatsapp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">WhatsApp Instant Chat</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground">+977 9827388429</p>
              </div>
            </div>
            <span className="text-xs text-emerald-400 font-medium">Chat Now →</span>
          </a>

          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            className="flex items-center justify-between p-4 rounded-xl glass border border-border/70 hover:border-primary/50 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Direct Phone</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground">{PERSONAL_INFO.phone}</p>
              </div>
            </div>
            <span className="text-xs text-primary font-medium">Call →</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-xl glass border border-border/70 hover:border-blue-500/50 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FaLinkedin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">LinkedIn Network</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground">pratik-kattel</p>
              </div>
            </div>
            <span className="text-xs text-blue-400 font-medium">Connect →</span>
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <div className="lg:col-span-7">
        <div className="glass gradient-border rounded-2xl p-6 sm:p-8 bg-card/60">
          <div className="mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Fill in your details below or select your inquiry type.
            </p>
          </div>

          {success ? (
            <div className="p-8 text-center space-y-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h4 className="text-lg font-bold text-foreground">Message Delivered!</h4>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
                Thank you for reaching out. Pratik has received your inquiry and will review it promptly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="text-xs font-semibold text-primary underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Inquiry Type Selector */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">
                  Inquiry Purpose
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {[
                    "Job Opportunity",
                    "Freelance / Project",
                    "Leadership / CAO",
                    "General Chat",
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-center ${
                        inquiryType === type
                          ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                          : "glass text-muted-foreground hover:text-foreground border-border/70"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1">
                    Company / Organization (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Tech Corp / Startup"
                    className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Senior Flutter Role / Intro Call"
                    className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the role, project, timeline, or tech stack..."
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-semibold text-xs sm:text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-50 glow-sm flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message to Pratik</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="text-center py-10 text-muted-foreground text-sm">Loading contact portal...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
