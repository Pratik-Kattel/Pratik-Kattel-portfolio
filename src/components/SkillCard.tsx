"use client";

import { motion } from "framer-motion";
import { memo } from "react";

interface Props {
  name: string;
  level: number;
  icon: React.ReactNode;
  index: number;
}

const SkillCard = memo(({ name, level, icon, index }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    whileHover={{ scale: 1.05 }}
    className="glass gradient-border rounded-xl p-5 flex flex-col items-center gap-3 group"
  >
    <div className="text-3xl text-primary group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <span className="text-sm font-medium text-foreground">{name}</span>
    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.05 + 0.3 }}
        className="h-full rounded-full"
        style={{ background: "linear-gradient(90deg, hsl(190 95% 50%), hsl(260 80% 60%))" }}
      />
    </div>
  </motion.div>
));

SkillCard.displayName = "SkillCard";
export default SkillCard;
