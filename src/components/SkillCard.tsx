"use client";

import { motion } from "framer-motion";
import { memo } from "react";

interface Props {
  name: string;
  level: number;
  icon?: React.ReactNode;
  index: number;
  highlight?: boolean;
  yearsOrProjects?: string;
}

const SkillCard = memo(({ name, level, icon, index, highlight, yearsOrProjects }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.04 }}
    whileHover={{ scale: 1.03, translateY: -2 }}
    className={`glass rounded-xl p-4 sm:p-5 flex flex-col justify-between group transition-all duration-300 ${
      highlight
        ? "border-primary/40 shadow-sm shadow-primary/10 bg-primary/[0.03]"
        : "border-border/60 hover:border-primary/40"
    }`}
  >
    <div className="flex items-center justify-between gap-2 mb-3">
      <div className="flex items-center gap-2.5">
        {icon && (
          <div className="text-2xl text-primary group-hover:scale-110 transition-transform">
            {icon}
          </div>
        )}
        <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
          {name}
        </span>
      </div>
      {yearsOrProjects && (
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-secondary text-muted-foreground whitespace-nowrap">
          {yearsOrProjects}
        </span>
      )}
    </div>

    <div>
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
        <span>Proficiency</span>
        <span className="font-mono text-primary font-medium">{level}%</span>
      </div>
      <div className="w-full h-1.5 bg-secondary/80 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.04 + 0.2 }}
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, hsl(190 95% 50%), hsl(260 80% 60%))" }}
        />
      </div>
    </div>
  </motion.div>
));

SkillCard.displayName = "SkillCard";
export default SkillCard;
