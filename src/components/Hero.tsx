import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          Available for opportunities
        </p>

        <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </h1>

        <h2 className="mb-6 text-xl font-medium text-slate-300 sm:text-2xl lg:text-3xl">
          {personalInfo.title}
        </h2>

        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
          {personalInfo.tagline}
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            View My Work
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-200 transition-all hover:border-cyan-500/50 hover:text-cyan-400"
          >
            Get In Touch
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-200 transition-all hover:border-cyan-500/50 hover:text-cyan-400"
          >
            LinkedIn
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: "3+", label: "Years Experience" },
            { value: "10+", label: "Projects Delivered" },
            { value: "Full", label: "Stack Expertise" },
            { value: "AI", label: "Workflow Focus" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-center backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-cyan-400 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-500 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
