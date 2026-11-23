"use client";

import { HiDownload, HiPrinter } from "react-icons/hi";
import { Mail, Phone, MapPin, Globe, ExternalLink, Award, CheckCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO, WORK_EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolioData";

export default function ResumeView() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-8">
      {/* Action Toolbar (Hidden during print) */}
      <div className="print:hidden glass rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 border border-border">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
          <Award className="w-4 h-4 text-primary" />
          <span>ATS-Formatted Web Resume • Updated for 2026</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
          >
            <HiPrinter className="w-4 h-4 text-primary" /> Print Resume
          </button>
          <a
            href={PERSONAL_INFO.cvUrl}
            download
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
          >
            <HiDownload className="w-4 h-4" /> Download PDF
          </a>
        </div>
      </div>

      {/* Printable ATS Document */}
      <div className="bg-card print:bg-white print:text-black rounded-2xl p-6 sm:p-12 border border-border print:border-none shadow-xl print:shadow-none max-w-4xl mx-auto space-y-8 text-foreground print:text-slate-900">
        {/* Header */}
        <div className="border-b border-border/80 print:border-slate-300 pb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-1 text-foreground print:text-slate-900">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-base sm:text-lg font-semibold text-primary print:text-slate-800 mb-3">
            {PERSONAL_INFO.headline}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground print:text-slate-600">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-primary" /> {PERSONAL_INFO.location}
            </span>
            <span>•</span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1 hover:underline">
              <Mail className="w-3.5 h-3.5 text-primary" /> {PERSONAL_INFO.email}
            </a>
            <span>•</span>
            <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-1 hover:underline">
              <Phone className="w-3.5 h-3.5 text-primary" /> {PERSONAL_INFO.phone}
            </a>
            <span>•</span>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">
              <FaGithub className="w-3.5 h-3.5 text-primary" /> GitHub: Pratik-Kattel
            </a>
          </div>
        </div>

        {/* Executive Summary */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary print:text-slate-900 border-b border-border/50 print:border-slate-300 pb-1">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 print:text-slate-700 leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>
        </section>

        {/* Work Experience */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary print:text-slate-900 border-b border-border/50 print:border-slate-300 pb-1">
            Work Experience
          </h2>

          <div className="space-y-6">
            {WORK_EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-foreground print:text-slate-900">
                      {exp.role} <span className="text-primary font-semibold">@ {exp.company}</span>
                    </h3>
                    <p className="text-xs text-muted-foreground print:text-slate-600">
                      {exp.type} • {exp.location}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-muted-foreground print:text-slate-600 sm:text-right">
                    <span>{exp.period}</span> ({exp.duration})
                  </div>
                </div>

                {exp.promotionNote && (
                  <p className="text-xs text-primary print:text-slate-800 italic font-medium">
                    ↳ {exp.promotionNote}
                  </p>
                )}

                <p className="text-xs text-foreground/80 print:text-slate-700 font-medium">
                  {exp.summary}
                </p>

                <ul className="space-y-1 pl-1">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-muted-foreground print:text-slate-600 flex items-start gap-1.5">
                      <span className="text-primary print:text-slate-800">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-xs text-muted-foreground print:text-slate-600 pt-1">
                  <strong>Technologies / Competencies:</strong> {exp.skills.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary print:text-slate-900 border-b border-border/50 print:border-slate-300 pb-1">
            Selected Engineering Projects
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {PROJECTS.slice(0, 4).map((proj) => (
              <div key={proj.id} className="p-3 rounded-lg bg-secondary/30 print:bg-slate-50 border border-border/40 print:border-slate-200 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-foreground print:text-slate-900">{proj.title}</h4>
                  <span className="text-[10px] text-primary font-mono">{proj.metrics}</span>
                </div>
                <p className="text-muted-foreground print:text-slate-600">{proj.tagline}</p>
                <p className="text-[11px] text-muted-foreground/80 print:text-slate-500 font-mono">
                  Stack: {proj.tags.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Skills */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary print:text-slate-900 border-b border-border/50 print:border-slate-300 pb-1">
            Technical & Executive Skills
          </h2>
          <div className="space-y-1.5 text-xs text-muted-foreground print:text-slate-700">
            <p>
              <strong className="text-foreground print:text-slate-900">Mobile Development:</strong> Flutter, Dart, State Management (Provider/Bloc/Riverpod), Mobile UI/UX, Maps & Geolocation.
            </p>
            <p>
              <strong className="text-foreground print:text-slate-900">Backend & Databases:</strong> Django, Python, Node.js, Express, PostgreSQL, MongoDB, RESTful APIs, JWT Auth.
            </p>
            <p>
              <strong className="text-foreground print:text-slate-900">Frontend & Web:</strong> TypeScript, JavaScript, React, Next.js, Tailwind CSS, HTML5, SEO Architecture.
            </p>
            <p>
              <strong className="text-foreground print:text-slate-900">Leadership & Ops:</strong> Chief Administrative Officer (CAO) Operations, Strategic Roadmaps, Cross-Functional Team Coordination.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
