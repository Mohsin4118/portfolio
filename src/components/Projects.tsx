import { featuredProjects } from "@/data/portfolio";
import { SectionHeading } from "./About";

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-900/30 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Projects"
          title="Featured work"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project) => {
            const CardWrapper = project.url ? "a" : "article";
            const cardProps = project.url
              ? {
                  href: project.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <CardWrapper
                key={project.name}
                {...cardProps}
                className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-lg font-bold text-cyan-400">
                  {project.name.charAt(0)}
                </div>

                <h3 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-cyan-400">
                  {project.name}
                </h3>

                <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.url && (
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-cyan-400 transition-transform group-hover:translate-x-0.5">
                      Visit site
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </span>
                  )}
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
