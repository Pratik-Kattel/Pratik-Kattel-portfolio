"use client";

import { motion } from "framer-motion";
import { memo } from "react";
import { HiExternalLink } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { ProjectItem } from "@/data/portfolioData";
import { Layers } from "lucide-react";

interface Props {
  project: ProjectItem;
  index: number;
}

const ProjectCard = memo(({ project, index }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45, delay: index * 0.08 }}
    whileHover={{ y: -6 }}
    className="glass gradient-border rounded-xl p-6 flex flex-col justify-between group hover:border-primary/50 transition-all duration-300"
  >
    <div>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
          <Layers className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-2">
          {project.metrics && (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {project.metrics}
            </span>
          )}
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-secondary text-muted-foreground">
            {project.category}
          </span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-xs font-medium text-primary/90 mb-2.5">{project.tagline}</p>
      <p className="text-muted-foreground text-xs sm:text-sm mb-5 leading-relaxed">
        {project.description}
      </p>
    </div>

    <div>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-secondary/80 text-foreground/80 border border-border/50"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" />
              Source Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <HiExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
        <span className="text-[10px] text-muted-foreground font-mono">Production Ready</span>
      </div>
    </div>
  </motion.div>
));

ProjectCard.displayName = "ProjectCard";
export default ProjectCard;
