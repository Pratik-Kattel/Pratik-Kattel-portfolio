"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";

interface Props {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
}

export default function AchievementImage({ src, alt, className = "", aspect = "aspect-[4/3]" }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className={`relative overflow-hidden rounded-xl border border-border/60 hover:border-primary/50 transition-all duration-300 cursor-pointer group bg-card/50 ${aspect} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-[11px] font-semibold text-white bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-sm">
            View Photo
          </span>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden glass border border-border shadow-2xl"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                aria-label="Close"
              >
                <HiX className="w-5 h-5" />
              </button>
              <img
                src={src}
                alt={alt}
                className="w-full h-full max-h-[82vh] object-contain rounded-2xl"
              />
              <p className="p-3 text-center text-xs text-muted-foreground bg-card/80">
                {alt}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
