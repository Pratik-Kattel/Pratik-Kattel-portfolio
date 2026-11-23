"use client";

import { motion } from "framer-motion";
import { HiBriefcase, HiSparkles, HiArrowNarrowUp } from "react-icons/hi";
import { WORK_EXPERIENCES } from "@/data/portfolioData";
import Link from "next/link";
import { CheckCircle2, TrendingUp, Building2, MapPin, Calendar, Award } from "lucide-react";

export default function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  const experiences = compact ? WORK_EXPERIENCES.slice(0, 2) : WORK_EXPERIENCES;

  return (
    <div className="space-y-8">
      {/* Tech Trendo Company Overview Card */}
      <div className="glass gradient-border rounded-2xl p-6 sm:p-8 bg-card/70 border border-primary/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
          <div className="flex items-center gap-4">
            {/* Tech Trendo Logo Badge */}
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-indigo-500/20 border border-primary/30 flex items-center justify-center shadow-lg shadow-primary/5">
              <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="12" r="5" stroke="currentColor" />
                <circle cx="16" cy="12" r="5" stroke="currentColor" />
                <path d="M12 9.5l2.5 5" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">Tech Trendo</h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground mt-1">
                <span className="font-medium text-foreground/90">6 mos total tenure</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> Asia · On-site
                </span>
                <span>•</span>
                <span className="text-primary font-medium flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> 2x Internal Promotions
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
            >
              Contact CAO
            </Link>
            <Link
              href="/jobs"
              className="px-4 py-2 rounded-lg text-xs font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
            >
              Hiring Radar
            </Link>
          </div>
        </div>

        {/* Career Progression Pathway */}
        <div className="relative pt-6">
          <div className="absolute left-4 sm:left-6 top-8 bottom-4 w-0.5 bg-gradient-to-b from-primary via-cyan-400 to-border" />

          <div className="space-y-8">
            {WORK_EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex items-start gap-4 sm:gap-6 pl-1"
              >
                {/* Timeline node */}
                <div
                  className={`relative z-10 flex-shrink-0 w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center border-2 transition-transform duration-300 ${
                    exp.isCurrent
                      ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_hsl(var(--primary)/0.6)]"
                      : "bg-background text-primary border-primary/50"
                  }`}
                >
                  {exp.isCurrent ? (
                    <Award className="w-4 sm:w-5 h-4 sm:h-5" />
                  ) : (
                    <HiBriefcase className="w-4 sm:w-5 h-4 sm:h-5" />
                  )}
                </div>

                {/* Content Box */}
                <div className="flex-1 glass rounded-xl p-5 sm:p-6 border border-border/70 hover:border-primary/40 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base sm:text-lg font-bold text-foreground">
                          {exp.role}
                        </h4>
                        {exp.isCurrent && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            Present Role
                          </span>
                        )}
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                          {exp.type}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground mt-0.5">
                        <span className="font-semibold text-primary">{exp.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-mono">
                          <Calendar className="w-3 h-3 text-muted-foreground" />
                          {exp.duration} ({exp.period})
                        </span>
                      </div>
                    </div>

                    {exp.isPromotion && (
                      <span className="self-start sm:self-center inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/25">
                        <HiArrowNarrowUp className="w-3.5 h-3.5 text-primary" /> Promoted
                      </span>
                    )}
                  </div>

                  {exp.promotionNote && (
                    <div className="my-3 p-3 rounded-lg bg-primary/[0.07] border border-primary/20 text-xs text-foreground/90 leading-relaxed italic">
                      "{exp.promotionNote}"
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-foreground/90 font-medium mb-3">
                    {exp.summary}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags */}
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                      Key Competencies & Technologies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-2.5 py-1 rounded-md bg-secondary/80 text-foreground border border-border/60 hover:border-primary/40 transition-colors font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
