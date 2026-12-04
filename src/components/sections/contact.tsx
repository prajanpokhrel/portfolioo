import { ArrowUpRight } from "lucide-react";
import { CopyEmail } from "@/components/ui/copy-email";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { site, socialLinks } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-5 font-mono text-xs uppercase tracking-widest text-accent">
            06 · Contact
          </p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Have an idea? Let&apos;s build something great.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Whether it&apos;s a new app or one that needs a developer who actually
            finishes things — I&apos;d like to hear about it.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center gap-6">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Say Hello
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <CopyEmail email={site.email} />

            <SocialLinks links={socialLinks} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
