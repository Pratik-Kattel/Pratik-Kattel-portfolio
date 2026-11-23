"use client";

import { useState, useEffect, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX, HiDownload, HiBriefcase } from "react-icons/hi";
import { Sparkles, Send } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { PERSONAL_INFO } from "@/data/portfolioData";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/experience", label: "Experience", badge: "CAO" },
  { path: "/projects", label: "Projects" },
  { path: "/skills", label: "Skills" },
  { path: "/jobs", label: "Job Search & Radar", highlight: true },
  { path: "/resume", label: "Resume" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const Navbar = memo(() => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-lg shadow-black/5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-narrow mx-auto flex items-center justify-between px-4 sm:px-6 h-16 sm:h-20">
        {/* Brand & Availability Status */}
        <div className="flex items-center gap-3.5">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-primary/40 group-hover:ring-primary transition-all duration-300">
              <Image
                src="/images/pratik.png"
                alt="Pratik Kattel"
                fill
                sizes="40px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  Pratik Kattel
                </span>
                <span className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded bg-primary/15 text-primary border border-primary/20">
                  CAO
                </span>
              </div>
              <span className="text-[11px] text-muted-foreground hidden sm:block">
                Full Stack & Mobile Engineer
              </span>
            </div>
          </Link>

          {/* Quick Recruiter Status Beacon */}
          <Link
            href="/jobs"
            className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Hire
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                }`}
              >
                {item.label}
                {item.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {item.badge}
                  </span>
                )}
                {item.highlight && (
                  <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                )}
                {isActive && (
                  <motion.div
                    layoutId="desktop-active-nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Hire Me, CV, Theme) */}
        <div className="hidden sm:flex items-center gap-2 sm:gap-2.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm hover:scale-[1.02]"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </Link>

          <a
            href={PERSONAL_INFO.cvUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
            title="Download ATS-Friendly Resume"
          >
            <HiDownload className="w-3.5 h-3.5" />
            <span className="hidden md:inline">CV</span>
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/contact"
            className="sm:hidden px-2.5 py-1 rounded-md text-xs font-semibold bg-primary text-primary-foreground"
          >
            Hire
          </Link>
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-foreground rounded-lg hover:bg-secondary/50 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/95 backdrop-blur-2xl border-b border-border/80 overflow-hidden px-4 py-4 shadow-xl"
          >
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-border/50">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs text-emerald-400 font-medium">Available for Opportunities</span>
              </div>
              <span className="text-xs text-muted-foreground">Kathmandu, Nepal</span>
            </div>

            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "text-primary bg-primary/10 font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/20 text-primary">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-border/50 grid grid-cols-2 gap-2">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground text-center"
              >
                <Send className="w-3.5 h-3.5" />
                Hire Me
              </Link>
              <a
                href={PERSONAL_INFO.cvUrl}
                download
                className="flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium glass border-border text-foreground text-center"
              >
                <HiDownload className="w-3.5 h-3.5" />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
});

Navbar.displayName = "Navbar";
export default Navbar;
