"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard, { type Project } from "@/components/ProjectCard";

const projects: Project[] = [
  {
    title: "nepal_address & nepal_address_flutter",
    description: "Published open-source Dart and Flutter monorepo on pub.dev providing an offline embedded database, bilingual search (English/Nepali/Romanized), and cascading UI address pickers for Nepal's administrative divisions.",
    tags: ["Dart", "Flutter", "pub.dev", "Zero Dependencies", "Open Source"],
    github: "https://github.com/Pratik-Kattel/nepal_address",
    live: "/packages",
    image: "/images/packages/pub_dev_flutter.png",
  },
  {
    title: "BolChal",
    description: "BolChal is a modern conversational chatbot built using Flutter and powered by the Gemini API. It provides a clean and user-friendly interface for real-time, intelligent, and natural conversations inspired by everyday Nepali communication.",
    tags: ["Flutter", "Gemini API", "Dart", "AI"],
    github: "https://github.com/Pratik-Kattel",
  },
  {
    title: "Facebook Clone App",
    description: "A beginner-friendly full-stack Facebook clone built with Flutter (frontend) and Node.js + Express with MongoDB (backend). Features include user authentication, new user registration, and a UI inspired by the original Facebook app.",
    tags: ["Flutter", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/Pratik-Kattel",
  },
  {
    title: "Learn Loop App",
    description: "LearnLoop is a full-stack learning platform built for students, designed to simplify and enhance their learning journey. Features JWT-based authentication, image uploads, OTP verification via NodeMailer, and full CRUD operations.",
    tags: ["Flutter", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/Pratik-Kattel",
  },
  {
    title: "GharKhoj App",
    description: "A property finder application for Nepal featuring map integration, advanced search filters, and property listing management.",
    tags: ["Flutter", "Google Maps", "Geolocation"],
    github: "https://github.com/Pratik-Kattel",
  },
];

export default function Projects() {
  return (
    <PageTransition>
      <section className="section-padding pt-28">
        <div className="container-narrow mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                My <span className="gradient-text">Projects</span>
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                A selection of projects I've built, ranging from AI chatbots to property finder apps.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
