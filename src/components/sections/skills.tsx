import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Skills"
            title="Tools I reach for, not a badge collection."
          />
        </Reveal>

        <div className="mt-14 divide-y divide-border border-t border-border">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.1}>
              <div className="grid gap-6 py-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">
                    {group.category}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border px-3.5 py-2 font-mono text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
