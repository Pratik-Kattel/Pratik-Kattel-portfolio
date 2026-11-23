"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight, Mail, Phone, ExternalLink } from "lucide-react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";

const SKILL_OPTIONS = [
  { id: "flutter", label: "Flutter & Dart", category: "Mobile", weight: 20 },
  { id: "django", label: "Django & Python", category: "Backend", weight: 15 },
  { id: "nodejs", label: "Node.js & Express", category: "Backend", weight: 15 },
  { id: "fullstack", label: "Full-Stack System Architecture", category: "Architecture", weight: 15 },
  { id: "leadership", label: "CAO / Tech Leadership & Ops", category: "Leadership", weight: 15 },
  { id: "rest-api", label: "REST APIs & Databases (SQL/NoSQL)", category: "Data", weight: 10 },
  { id: "nextjs", label: "Next.js / React Web", category: "Web", weight: 10 },
];

export default function RecruiterMatchTool() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "flutter",
    "django",
    "nodejs",
    "leadership"
  ]);

  const toggleSkill = (id: string) => {
    setSelectedSkills((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const totalPossible = SKILL_OPTIONS.reduce((acc, curr) => acc + curr.weight, 0);
  const matchedScore = SKILL_OPTIONS.filter((s) => selectedSkills.includes(s.id)).reduce(
    (acc, curr) => acc + curr.weight,
    0
  );

  const matchPercent = Math.min(
    100,
    Math.round((matchedScore / totalPossible) * 100) + (selectedSkills.length > 0 ? 5 : 0)
  );

  const selectedLabels = SKILL_OPTIONS.filter((s) => selectedSkills.includes(s.id))
    .map((s) => s.label)
    .join(", ");

  const contactMailSubject = encodeURIComponent(
    `Interview Opportunity for Pratik Kattel (${matchPercent}% Match)`
  );
  const contactMailBody = encodeURIComponent(
    `Hi Pratik,\n\nI reviewed your portfolio and matched our hiring requirements for: ${selectedLabels}.\n\nWe would love to discuss an open opportunity with you.\n\nBest regards,\n[Recruiter Name / Company]`
  );

  return (
    <div className="glass gradient-border rounded-2xl p-6 sm:p-8 bg-card/60">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-border/50">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Recruiter Fast-Track Dossier
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
            Role Suitability & Match Calculator
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Select the capabilities your team is hiring for to check match compatibility with Pratik's background.
          </p>
        </div>

        {/* Dynamic Match Score Badge */}
        <div className="flex items-center gap-3 bg-secondary/80 px-4 py-3 rounded-xl border border-border">
          <div className="text-right">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground block font-semibold">
              Profile Match
            </span>
            <span className="text-2xl font-extrabold text-primary font-mono">
              {selectedSkills.length === 0 ? "0%" : `${matchPercent}%`}
            </span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-primary/30 flex items-center justify-center bg-primary/10">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>

      {/* Selectable Skill Chips */}
      <div className="space-y-3 mb-6">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          What is your open role looking for? (Click to toggle)
        </label>
        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((item) => {
            const isSelected = selectedSkills.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleSkill(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20 scale-[1.02]"
                    : "glass text-foreground/80 border-border/70 hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] ${
                    isSelected ? "bg-white text-primary" : "border border-muted-foreground/40"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recruiter Cheat Sheet Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-secondary/40 border border-border/50 text-xs mb-6">
        <div>
          <span className="text-muted-foreground block text-[11px]">Availability</span>
          <span className="font-semibold text-emerald-400">Immediate / Active</span>
        </div>
        <div>
          <span className="text-muted-foreground block text-[11px]">Work Preferences</span>
          <span className="font-semibold text-foreground">Remote / Hybrid / Relocation</span>
        </div>
        <div>
          <span className="text-muted-foreground block text-[11px]">Current Executive Role</span>
          <span className="font-semibold text-primary">CAO @ Tech Trendo</span>
        </div>
        <div>
          <span className="text-muted-foreground block text-[11px]">Core Tech Pillars</span>
          <span className="font-semibold text-foreground">Flutter • Django • Node</span>
        </div>
      </div>

      {/* Call to action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <p className="text-xs text-muted-foreground text-center sm:text-left">
          Ready to invite Pratik for an interview or fast-track technical discussion?
        </p>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <a
            href={`mailto:${PERSONAL_INFO.email}?subject=${contactMailSubject}&body=${contactMailBody}`}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            Fast-Track Interview Email
          </a>
          <Link
            href={`/contact?match=${matchPercent}`}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
          >
            Custom Message <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
