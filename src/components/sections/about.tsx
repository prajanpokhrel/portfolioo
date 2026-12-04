import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const approach = [
  {
    title: "Philosophy",
    body: "Good software is invisible — it just works, loads fast, and gets out of the user's way. I'd rather ship something simple that feels obvious than something clever that needs explaining.",
  },
  {
    title: "Approach",
    body: "I resist writing code before I understand the problem. I sketch the flow, question what's actually needed, build the smallest version that proves the idea, then iterate on what real usage breaks.",
  },
];

const details = [
  "Based in Lalitpur, Nepal",
  "Flutter, Dart & Firebase",
  "Started in 3D modeling & UI/UX",
  "Apps live on Play Store & App Store",
];

export function About() {
  return (
    <section id="about" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="About"
            title="I build the parts of an app people never think about — and that's the point."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              I&apos;m Prajan Pokhrel, a Flutter Developer based in Lalitpur, Nepal, building
              production apps with Dart and Firebase. I started out in 3D modeling and
              UI/UX design, which still shapes how I think about interfaces today.
              I&apos;ve since shipped apps across education, fintech, and enterprise
              management — each one built to hold up outside of a demo, handling flaky
              networks, weird screen sizes, and the edge cases nobody mentions in the brief.
            </p>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-8 sm:grid-cols-4 lg:grid-cols-2">
              {details.map((detail) => (
                <li key={detail} className="flex items-start gap-2 text-sm text-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {detail}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="space-y-8">
            {approach.map((block, index) => (
              <Reveal key={block.title} delay={0.1 + index * 0.1}>
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-medium uppercase tracking-wide text-foreground">
                    {block.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{block.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
