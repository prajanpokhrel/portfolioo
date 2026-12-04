import { ProjectPreview } from "@/components/sections/project-preview";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title="A few things I've shipped."
          />
        </Reveal>

        <div className="mt-20 space-y-28">
          {projects.map((project, index) => (
            <Reveal key={project.slug}>
              <article
                className={`flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <ProjectPreview project={project} className="lg:flex-1" />

                <div className="lg:flex-1">
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    <span className="font-medium text-foreground">Role — </span>
                    {project.role}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border px-3 py-1 font-mono text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
