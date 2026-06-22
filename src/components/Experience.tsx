import { experience } from "@/data/portfolio";
import { SectionHeading } from "./About";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          title="Where I've built & shipped"
        />

        <div className="relative space-y-12">
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-cyan-500/50 via-slate-700 to-transparent md:block" />

          {experience.map((job) => (
            <article key={job.company} className="relative md:pl-10">
              <div className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-2 border-cyan-500 bg-slate-950 md:block" />

              <div className="mb-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white">{job.company}</h3>
                    <p className="text-cyan-400">{job.role}</p>
                  </div>
                  <div className="text-right text-sm text-slate-500">
                    <p>{job.period}</p>
                    <p>
                      {job.location}
                      {job.type ? ` · ${job.type}` : ""}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {job.projects.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
                  >
                    <h4 className="mb-3 font-semibold text-white">
                      {project.name}
                    </h4>

                    {project.tags && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-2">
                      {project.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-relaxed text-slate-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
