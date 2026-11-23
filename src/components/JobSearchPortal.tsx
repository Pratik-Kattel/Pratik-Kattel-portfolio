"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Briefcase,
  ExternalLink,
  MapPin,
  DollarSign,
  Send,
  Building,
  Filter,
  CheckCircle,
  Globe,
  Sparkles,
} from "lucide-react";
import {
  TARGET_JOB_ROLES,
  CURATED_JOB_PORTALS,
  SAMPLE_LIVE_TECH_JOBS,
  PERSONAL_INFO,
  CuratedJob,
} from "@/data/portfolioData";
import Link from "next/link";

export default function JobSearchPortal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [submitted, setSubmitted] = useState(false);
  const [recruiterForm, setRecruiterForm] = useState({
    recruiterName: "",
    company: "",
    email: "",
    roleTitle: "",
    locationType: "Remote",
    salaryRange: "",
    jobUrl: "",
    message: "",
  });

  const filteredJobs = useMemo(() => {
    return SAMPLE_LIVE_TECH_JOBS.filter((job) => {
      const matchesCategory =
        selectedCategory === "All" ||
        job.category === selectedCategory ||
        (selectedCategory === "Remote" && job.type === "Remote");

      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        job.role.toLowerCase().includes(q) ||
        job.companyType.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q)) ||
        job.location.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleRecruiterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Open mailto fallback with populated info
    const subject = encodeURIComponent(
      `[Job Opportunity] ${recruiterForm.roleTitle} at ${recruiterForm.company}`
    );
    const body = encodeURIComponent(
      `Hello Pratik,\n\nI am contacting you from ${recruiterForm.company} regarding the ${recruiterForm.roleTitle} position (${recruiterForm.locationType}).\n\nSalary / Rate: ${recruiterForm.salaryRange || "Competitive"}\nJob Link: ${recruiterForm.jobUrl || "N/A"}\n\nMessage:\n${recruiterForm.message}\n\nFrom: ${recruiterForm.recruiterName} (${recruiterForm.email})`
    );
    window.open(`mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`, "_blank");
  };

  return (
    <div className="space-y-16">
      {/* Search Header & Direct Job Board Shortcuts */}
      <div className="glass gradient-border rounded-2xl p-6 sm:p-8 bg-card/70">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
            <Globe className="w-3.5 h-3.5" />
            Global Tech Career Radar & Job Finder
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Explore Open Developer & Tech Roles
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Search active opportunities matching Flutter, Django, Full-Stack, and Leadership skill sets. Connect with top remote job portals or submit open positions directly to Pratik.
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs by keyword (e.g., Flutter, Django, Full-Stack, Remote, Lead)..."
            className="w-full pl-12 pr-4 py-3.5 bg-secondary/60 border border-border/80 rounded-xl text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3.5 text-xs text-muted-foreground hover:text-foreground"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1 font-medium">
            <Filter className="w-3 h-3" /> Filter:
          </span>
          {["All", "Flutter", "Full-Stack", "Leadership", "Remote"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm shadow-primary/20"
                  : "glass text-muted-foreground hover:text-foreground border-border/60"
              }`}
            >
              {cat === "All" ? "All Categories" : cat}
            </button>
          ))}
        </div>

        {/* Curated Matching Jobs Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground pb-1">
            <span>
              Showing <strong className="text-foreground">{filteredJobs.length}</strong> verified opportunity searches
            </span>
            <span>Targeting Mid, Senior & Lead levels</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                whileHover={{ y: -3 }}
                className="glass rounded-xl p-5 border border-border/70 hover:border-primary/40 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-[11px] font-semibold text-primary block">
                        {job.companyType}
                      </span>
                      <h4 className="text-base font-bold text-foreground">
                        {job.role}
                      </h4>
                    </div>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-secondary text-muted-foreground whitespace-nowrap">
                      {job.platform}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      {job.location}
                    </span>
                    {job.salaryRange && (
                      <span className="flex items-center gap-1 text-emerald-400 font-medium">
                        <DollarSign className="w-3 h-3" />
                        {job.salaryRange}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-secondary/80 text-foreground/80 border border-border/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <a
                    href={job.searchLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Explore Job Feed <ExternalLink className="w-3 h-3" />
                  </a>
                  <Link
                    href={`/contact?role=${encodeURIComponent(job.role)}`}
                    className="text-xs text-muted-foreground hover:text-foreground font-medium"
                  >
                    Hire Pratik for This →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Direct Global Job Board Launchpad */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
            Instant Job Board Search Portals
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Launch pre-filtered searches for Flutter, Django, and Full-Stack remote jobs on the world's leading tech job networks.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CURATED_JOB_PORTALS.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass gradient-border rounded-xl p-5 hover:-translate-y-1 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {portal.badge}
                  </span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {portal.name}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {portal.description}
                </p>
              </div>
              <span className="text-xs font-semibold text-primary mt-4 inline-flex items-center gap-1">
                Launch Search →
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Target Roles Pratik Is Actively Interviewing For */}
      <div className="glass rounded-2xl p-6 sm:p-8 border border-border/80">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">
            Career Targets
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
            Roles Pratik Is Actively Seeking
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Hiring managers and founders: here is a transparent breakdown of target titles, seniority, and technical sweet spots.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TARGET_JOB_ROLES.map((role) => (
            <div
              key={role.title}
              className="glass rounded-xl p-6 border border-border/60 hover:border-primary/40 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {role.readiness} Available
                  </span>
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {role.level}
                  </span>
                </div>
                <h4 className="text-base font-bold text-foreground mb-2">
                  {role.title}
                </h4>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  {role.summary}
                </p>
                <div className="space-y-1 text-xs text-muted-foreground mb-4">
                  <p>
                    <strong className="text-foreground">Location:</strong> {role.location}
                  </p>
                  <p>
                    <strong className="text-foreground">Engagement:</strong> {role.type.join(", ")}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/40 mb-4">
                  {role.topSkills.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] px-2 py-0.5 rounded bg-secondary text-foreground/80 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/contact?targetRole=${encodeURIComponent(role.title)}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <Send className="w-3.5 h-3.5" /> Interview for This Role
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recruiter Job Opportunity Submission Form */}
      <div className="glass gradient-border rounded-2xl p-6 sm:p-10 bg-card/60">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Recruiter & Employer Fast Intake
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
            Have a Job Opening? Submit Opportunity Directly
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Are you a tech recruiter, engineering manager, or startup founder hiring for mobile, full-stack, or technical management? Share the role details below for an expedited response.
          </p>
        </div>

        {submitted ? (
          <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-foreground">Opportunity Submitted Successfully!</h4>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Thank you for considering Pratik. Your email client should have opened with the pre-filled opportunity details. Pratik will review your opening and reply within 24 hours.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-primary underline pt-2"
            >
              Submit another role
            </button>
          </div>
        ) : (
          <form onSubmit={handleRecruiterSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Your Name / Recruiter Title *
                </label>
                <input
                  type="text"
                  required
                  value={recruiterForm.recruiterName}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, recruiterName: e.target.value })}
                  placeholder="e.g. Sarah Jenkins (Senior Talent Partner)"
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Company / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={recruiterForm.company}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, company: e.target.value })}
                  placeholder="e.g. Acme Tech, YC Startup, Global Agency"
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Your Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={recruiterForm.email}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Role Title *
                </label>
                <input
                  type="text"
                  required
                  value={recruiterForm.roleTitle}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, roleTitle: e.target.value })}
                  placeholder="e.g. Senior Flutter Developer"
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Work Setup
                </label>
                <select
                  value={recruiterForm.locationType}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, locationType: e.target.value })}
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                >
                  <option value="100% Remote (Worldwide)">100% Remote (Worldwide)</option>
                  <option value="Remote (Asia Timezone)">Remote (Asia Timezone)</option>
                  <option value="Hybrid / On-site (Nepal)">Hybrid / On-site (Nepal)</option>
                  <option value="Relocation Sponsored">Relocation Sponsored</option>
                  <option value="Contract / Project-Based">Contract / Project-Based</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Salary / Compensation Range (USD or NPR)
                </label>
                <input
                  type="text"
                  value={recruiterForm.salaryRange}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, salaryRange: e.target.value })}
                  placeholder="e.g. $60,000 - $90,000 / yr or Competitive"
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Job Description Link (Optional)
                </label>
                <input
                  type="url"
                  value={recruiterForm.jobUrl}
                  onChange={(e) => setRecruiterForm({ ...recruiterForm, jobUrl: e.target.value })}
                  placeholder="https://company.com/careers/role"
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1">
                Opportunity Summary & Message
              </label>
              <textarea
                rows={3}
                value={recruiterForm.message}
                onChange={(e) => setRecruiterForm({ ...recruiterForm, message: e.target.value })}
                placeholder="Share key requirements, tech stack, team context, or why you think Pratik would be a strong fit..."
                className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground">
                Sent directly to <span className="font-mono text-primary">{PERSONAL_INFO.email}</span>
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
              >
                <Send className="w-4 h-4" /> Send Job Opportunity
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
