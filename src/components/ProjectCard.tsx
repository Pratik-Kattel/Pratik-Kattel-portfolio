"use client";

import { motion } from "framer-motion";
import { memo } from "react";
import Link from "next/link";
import { HiExternalLink } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  image?: string;
}

interface Props {
  project: Project;
  index: number;
}

const ProjectCard = memo(({ project, index }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -8 }}
    className="glass gradient-border rounded-xl overflow-hidden group"
  >
    {project.image && (
      <div className="h-48 overflow-hidden bg-secondary">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    )}
    <div className="p-6">
      <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            Code
          </a>
        )}
        {project.live && (
          project.live.startsWith("/") ? (
            <Link
              href={project.live}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              <HiExternalLink className="w-4 h-4" />
              View Package
            </Link>
          ) : (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <HiExternalLink className="w-4 h-4" />
              Live
            </a>
          )
        )}
      </div>
    </div>
  </motion.div>
));

ProjectCard.displayName = "ProjectCard";
export default ProjectCard;
