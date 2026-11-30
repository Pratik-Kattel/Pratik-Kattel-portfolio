"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({ code, language = "bash", title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard access denied or unavailable
    }
  };

  return (
    <div className="relative rounded-xl border border-border/60 bg-secondary/30 overflow-hidden group">
      {title && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/40 bg-secondary/50 text-xs font-mono text-muted-foreground">
          <span>{title}</span>
          <span className="uppercase text-[10px] tracking-wider text-primary/80 font-semibold">{language}</span>
        </div>
      )}
      <div className="relative p-4 font-mono text-xs sm:text-sm text-foreground/90 overflow-x-auto leading-relaxed">
        <button
          onClick={handleCopy}
          type="button"
          aria-label="Copy code to clipboard"
          className="absolute top-3 right-3 p-1.5 rounded-lg border border-border/60 bg-card/80 hover:bg-card text-muted-foreground hover:text-foreground transition-colors opacity-90 group-hover:opacity-100 flex items-center gap-1 text-xs"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[11px] text-emerald-400 font-sans font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="text-[11px] font-sans font-medium">Copy</span>
            </>
          )}
        </button>
        <pre className="pr-16">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
