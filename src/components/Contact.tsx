import { personalInfo } from "@/data/portfolio";
import { SectionHeading } from "./About";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Contact"
          title="Let's build something great"
        />

        <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-8 sm:p-12">
          <p className="mb-8 max-w-xl text-lg text-slate-400">
            I&apos;m open to full-time roles, freelance projects, and collaborations.
            Whether you need a full-stack engineer for your next product or help
            scaling an existing platform — let&apos;s talk.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ContactCard
              label="Email"
              value={personalInfo.email}
              href={`mailto:${personalInfo.email}`}
            />
            <ContactCard
              label="Phone"
              value={personalInfo.phone}
              href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
            />
            <ContactCard
              label="LinkedIn"
              value="Connect on LinkedIn"
              href={personalInfo.linkedin}
              external
            />
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${personalInfo.email}?subject=Portfolio%20Inquiry`}
              className="rounded-lg bg-cyan-500 px-8 py-3 font-medium text-slate-950 transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              Send Email
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-8 py-3 font-medium text-slate-200 transition-all hover:border-cyan-500/50 hover:text-cyan-400"
            >
              View LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-cyan-500/40"
    >
      <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="text-sm font-medium text-slate-200">{value}</p>
    </a>
  );
}
