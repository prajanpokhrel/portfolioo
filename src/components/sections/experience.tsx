import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Experience"
            title="How I got here."
          />
        </Reveal>

        <ol className="mt-16 border-l border-border pl-8 sm:pl-10">
          {experience.map((item, index) => (
            <Reveal key={`${item.title}-${item.org}`} delay={index * 0.08} as="li">
              <div className="relative pb-14 last:pb-0">
                <span className="absolute -left-[2.56rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background sm:-left-[3.06rem]" />

                <p className="font-mono text-xs text-muted">{item.period}</p>
                <h3 className="mt-2 text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="text-sm text-muted">{item.org}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
