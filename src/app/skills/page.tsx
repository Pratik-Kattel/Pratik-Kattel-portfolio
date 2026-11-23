"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import SkillCard from "@/components/SkillCard";
import {
  SiFlutter, SiDart, SiNodedotjs, SiTypescript, SiJavascript,
  SiMongodb, SiGit, SiDocker, SiPostgresql, SiPython, SiDjango, SiMysql,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const skills = [
  { name: "Flutter", level: 92, icon: <SiFlutter /> },
  { name: "Dart", level: 90, icon: <SiDart /> },
  { name: "Django", level: 85, icon: <SiDjango /> },
  { name: "Python", level: 86, icon: <SiPython /> },
  { name: "Node.js", level: 84, icon: <SiNodedotjs /> },
  { name: "TypeScript", level: 80, icon: <SiTypescript /> },
  { name: "JavaScript", level: 88, icon: <SiJavascript /> },
  { name: "PostgreSQL", level: 75, icon: <SiPostgresql /> },
  { name: "MongoDB", level: 78, icon: <SiMongodb /> },
  { name: "MySQL", level: 75, icon: <SiMysql /> },
  { name: "Java", level: 70, icon: <FaJava /> },
  { name: "Git", level: 88, icon: <SiGit /> },
  { name: "Docker", level: 65, icon: <SiDocker /> },
];

export default function Skills() {
  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="container-narrow mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Skills & <span className="gradient-text">Technologies</span>
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Languages, frameworks, databases, and developer tools from my updated CV.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} {...skill} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
