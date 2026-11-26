"use client";

import { useState, useEffect, memo } from "react";

const phrases = [
  "Full Stack Flutter Developer in Nepal",
  "Full Stack App Developer in Nepal",
  "Flutter Developers in Nepal",
  "Full Stack Developer in Nepal",
  "Chief Administrative Officer @ Tech Trendo",
  "Node.js & Django Specialist",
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
            setTimeout(() => setDeleting(true), 1500);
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
      deleting ? 40 : 80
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
