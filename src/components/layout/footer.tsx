import { ArrowUp } from "lucide-react";
import { Suspense } from "react";
import { FooterYear } from "@/components/layout/footer-year";
import { SocialLinks } from "@/components/ui/social-links";
import { site, socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted">
          © <Suspense fallback={2026}><FooterYear /></Suspense> {site.name}. Built from
          scratch, not a template.
        </p>

        <div className="flex items-center gap-6">
          <SocialLinks links={socialLinks} className="gap-2" />
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
