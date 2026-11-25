"use client";

import { useState, useRef, FormEvent, memo } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";

const contactInfo = [
  { icon: <HiMail className="w-5 h-5" />, label: "Email", value: "kattelpratik007@gmail.com", href: "mailto:kattelpratik007@gmail.com" },
  { icon: <HiPhone className="w-5 h-5" />, label: "Phone", value: "+977 9827388429", href: "tel:+9779827388429" },
  { icon: <HiLocationMarker className="w-5 h-5" />, label: "Location", value: "Itahari, Nepal", href: "#" },
  { icon: <FaGithub className="w-5 h-5" />, label: "GitHub", value: "Pratik-Kattel", href: "https://github.com/Pratik-Kattel" },
];

const FloatingInput = memo(({ label, name, type = "text", required = true }: { label: string; name: string; type?: string; required?: boolean }) => (
  <div className="relative group">
    <input
      type={type}
      name={name}
      required={required}
      placeholder=" "
      className="peer w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
    />
    <label className="absolute left-4 top-3 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs bg-background px-1 pointer-events-none">
      {label}
    </label>
  </div>
));
FloatingInput.displayName = "FloatingInput";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_o2asbp9",
        "template_zzeemra",
        formRef.current,
        "wiIB6_2RP8muwm1WP"
      );
      toast.success("Message sent! I'll get back to you soon.");
      formRef.current.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="container-narrow mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Get In <span className="gradient-text">Touch</span>
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Have a project in mind or want to collaborate? Feel free to reach out!
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {/* Contact info */}
            <AnimatedSection>
              <div className="space-y-6">
                {contactInfo.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 glass rounded-xl hover:border-primary/30 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{c.label}</p>
                      <p className="text-sm font-medium text-foreground">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.15}>
              <form ref={formRef} onSubmit={handleSubmit} className="glass gradient-border rounded-xl p-6 space-y-5">
                <FloatingInput label="Your Name" name="name" />
                <FloatingInput label="Your Email" name="email" type="email" />
                <div className="relative group">
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                  />
                  <label className="absolute left-4 top-3 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs bg-background px-1 pointer-events-none">
                    Your Message
                  </label>
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50 glow-sm"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </motion.button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
