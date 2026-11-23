"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import SkillCard from "@/components/SkillCard";
import {
  SiFlutter, SiDart, SiNodedotjs, SiTypescript, SiJavascript,
  SiMongodb, SiGit, SiDocker, SiPostgresql,
} from "react-icons/si";

const skills = [
  { name: "Flutter", level: 90, icon: <SiFlutter /> },
  { name: "Dart", level: 88, icon: <SiDart /> },
  { name: "Node.js", level: 82, icon: <SiNodedotjs /> },
  { name: "TypeScript", level: 78, icon: <SiTypescript /> },
  { name: "JavaScript", level: 85, icon: <SiJavascript /> },
  { name: "MongoDB", level: 72, icon: <SiMongodb /> },
  { name: "PostgreSQL", level: 68, icon: <SiPostgresql /> },
  { name: "Git", level: 85, icon: <SiGit /> },
  { name: "Docker", level: 60, icon: <SiDocker /> },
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
                Technologies I work with daily to build amazing applications.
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
