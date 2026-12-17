import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { CERTS, EDUCATION, MILESTONES } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import StarField from "./StarField";

const accentStyles = {
  lavender: "bg-lavender text-white",
  terracotta: "bg-terracotta text-white",
  teal: "bg-teal text-[#111111]",
} as const;

export default function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <StarField />
      <div className="wrap relative z-10">
        <Reveal>
          <SectionHeading
            index="04"
            label="Journey"
            title={
              <>
                A timeline of
                <br />
                <em>curiosity.</em>
              </>
            }
            note="school, side quests, and small wins"
            intro="The formal layer underneath the projects: where I studied, what I certified, and the years that turned curiosity into a practice."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <ol className="relative border-l border-line/70 pl-6 sm:pl-8">
              {MILESTONES.map((milestone) => (
                <li key={`${milestone.year}-${milestone.title}`} className="relative pb-9 last:pb-0">
                  <span
                    className={`absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-paper sm:-left-[39px] ${
                      accentStyles[milestone.accent]
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-serif text-[2.6rem] leading-none text-ink/40">
                      {milestone.year}
                    </span>
                    <h3 className="font-serif text-[1.65rem] leading-none text-ink">
                      {milestone.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-soft/50">
                    {milestone.org}
                  </p>
                  <p className="mt-3 max-w-[58ch] text-[0.9rem] leading-[1.75] text-ink-soft">
                    {milestone.body}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line/60 bg-paper/50 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.08em] text-ink-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="paper-card tape p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/60">
                  <Award size={15} className="text-terracotta" />
                  Certifications
                </div>
                <ul className="mt-5 divide-y divide-line/50">
                  {CERTS.map((cert) => (
                    <li key={cert.title} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                      <div>
                        <p className="text-[0.82rem] font-medium leading-snug text-ink">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 text-[0.62rem] uppercase tracking-[0.08em] text-ink-soft/50">
                          {cert.issuer} · {cert.date}
                        </p>
                      </div>
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${cert.title} certificate`}
                          className="mt-0.5 shrink-0 text-ink-soft/40 transition hover:text-lavender"
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal/70" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="paper-card p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/60">
                  <GraduationCap size={15} className="text-lavender" />
                  Education
                </div>
                <h3 className="mt-3 font-serif text-[1.4rem] leading-tight text-ink">
                  {EDUCATION.school}
                </h3>
                <p className="mt-1 text-[0.76rem] leading-[1.6] text-ink-soft">
                  {EDUCATION.degree} · {EDUCATION.specialization} ·{" "}
                  {EDUCATION.years} · CGPA {EDUCATION.cgpa}/10
                </p>
                <div className="mt-4 border-t border-line/50 pt-4">
                  {EDUCATION.schoolHistory.map((school) => (
                    <div key={school.name} className="flex items-baseline justify-between gap-3 py-1.5">
                      <span className="text-[0.74rem] text-ink-soft">{school.name}</span>
                      <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.08em] text-ink-soft/45">
                        {school.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
