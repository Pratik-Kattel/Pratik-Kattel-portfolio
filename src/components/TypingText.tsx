"use client";

import { useState, useEffect, memo } from "react";

const phrases = [
  "Chief Administrative Officer @ Tech Trendo",
  "Full Stack Engineer",
  "Flutter & Dart Specialist",
  "Django & Node.js Backend Architect",
  "Available for High-Impact Roles 🚀",
];

const TypingText = memo(() => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (charIndex < current.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setDeleting(true), 1600);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((c) => c - 1);
          } else {
            setDeleting(false);
            setPhraseIndex((p) => (p + 1) % phrases.length);
          }
        }
      },
      deleting ? 35 : 70
    );
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex]);

  return (
    <span className="text-primary font-semibold">
      {phrases[phraseIndex].slice(0, charIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
});

TypingText.displayName = "TypingText";
export default TypingText;
