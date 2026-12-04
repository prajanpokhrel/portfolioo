import { CheckSquare, Gem, GraduationCap, Users, Wallet, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/site";

const icons: Record<Project["icon"], LucideIcon> = {
  wallet: Wallet,
  users: Users,
  gem: Gem,
  "graduation-cap": GraduationCap,
  "check-square": CheckSquare,
};

function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ProjectPreview({ project, className }: { project: Project; className?: string }) {
  const Icon = icons[project.icon];

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -left-4 -top-6 select-none font-mono text-[9rem] font-bold leading-none text-border/60"
      >
        {initials(project.name)}
      </span>
      <Icon className="relative h-14 w-14 text-accent" strokeWidth={1.25} />

      {(project.androidUrl || project.iosUrl) && (
        <div className="absolute bottom-4 left-4 flex gap-2">
          {project.androidUrl && (
            <a
              href={project.androidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border bg-background/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
            >
              Play Store
            </a>
          )}
          {project.iosUrl && (
            <a
              href={project.iosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border bg-background/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
            >
              App Store
            </a>
          )}
        </div>
      )}
    </div>
  );
}
