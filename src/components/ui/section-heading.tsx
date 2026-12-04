import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  className?: string;
}

export function SectionHeading({ index, eyebrow, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-start gap-4", className)}>
      <span className="pt-1.5 font-mono text-xs text-muted">{index}</span>
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </div>
    </div>
  );
}
