import { interests, personalInfo } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About Me"
          title="Engineering intelligent, high-performance solutions"
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-slate-400">
              {personalInfo.summary}
            </p>
            <p className="mt-6 leading-relaxed text-slate-400">
              Based in <span className="text-slate-200">{personalInfo.location}</span>,
              I specialize in building production-grade applications — from headless
              Shopify storefronts and CRM platforms to fintech systems and lead
              automation pipelines. I enjoy turning complex business requirements into
              clean, maintainable code.
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="mb-4 font-semibold text-white">Quick Info</h3>
              <dl className="space-y-4">
                {[
                  { label: "Location", value: personalInfo.location },
                  { label: "Email", value: personalInfo.email },
                  { label: "Phone", value: personalInfo.phone },
                  { label: "Role", value: personalInfo.title },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-300">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-slate-800 pt-6">
                <h4 className="mb-3 text-sm font-medium text-slate-300">
                  Interests
                </h4>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-12">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-cyan-400">
        {label}
      </p>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
    </div>
  );
}

export { SectionHeading };
