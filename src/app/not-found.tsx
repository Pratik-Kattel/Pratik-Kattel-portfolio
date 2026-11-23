import Link from "next/link";
import { ArrowLeft, Home, Search, Briefcase } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center section-padding pt-32">
      <div className="glass gradient-border rounded-2xl p-8 sm:p-12 max-w-lg mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto font-mono text-2xl font-bold">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            The link you followed might be broken or the page may have been moved.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all glow-sm"
          >
            <Home className="w-3.5 h-3.5" /> Return Home
          </Link>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
          >
            <Briefcase className="w-3.5 h-3.5 text-primary" /> View Experience
          </Link>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium glass border-border hover:border-primary/50 text-foreground transition-all"
          >
            <Search className="w-3.5 h-3.5 text-primary" /> Career Radar
          </Link>
        </div>
      </div>
    </div>
  );
}
