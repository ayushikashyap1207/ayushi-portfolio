import {
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { EDUCATION, FACTS, PROFILE } from "../data";
import { Sparkle } from "./Doodles";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import StarField from "./StarField";

const achievements = [
  "93.3% faithfulness on the LedgerMind LLM evaluation",
  "87.3% precision at top-1% on anomaly detection",
  "100% classification accuracy on Nyaya Mitra",
  "5 stars on GitHub for NYAYA-MITRA",
];

export default function About() {
  return (
    <section id="about" className="band-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <StarField variant="dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-lavender/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-teal/10 blur-3xl"
      />

      <div className="wrap relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              index="01"
              label="About"
              title={
                <>
                  A little more
                  <br />
                  <em>than code.</em>
                </>
              }
              note="the person behind the projects"
              dark
            />
          </Reveal>
          <Sparkle className="mb-4 hidden h-12 w-12 rotate-12 text-terracotta/80 sm:block" />
        </div>

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <Reveal>
            <div className="prose-journal max-w-[62ch]">
              <p>
                I'm Ayushi — a final-year B.Tech CS student at{" "}
                <strong>VIT Bhopal</strong>, specializing in AI &amp; ML, and
                currently based in <strong>Bengaluru</strong>. I got into this
                field because I loved the feeling of making a machine do
                something it couldn't do yesterday; I've been chasing that
                feeling ever since.
              </p>
              <p>
                I'm curious, steady, and easy to work with — or at least that's
                what my teammates tell me. I ask a lot of questions, I like
                understanding the <strong>why before the how</strong>, and I'd
                rather build something small that genuinely helps someone than
                something impressive that never leaves the notebook.
              </p>
              <p>
                Outside of code, I'm usually prototyping interfaces, comparing
                model architectures, or talking someone's ear off about an idea
                I just had. I like work where the engineering and the interface
                are designed together.
              </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-lavender pl-5">
              <Quote size={18} className="mb-2 text-lavender/80" />
              <p className="font-serif text-[clamp(1.5rem,2.8vw,2.05rem)] italic leading-[1.18] text-cream">
                “Good work starts with listening — to people, to data, and to
                the problem.”
              </p>
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-cream/15 bg-cream/[0.06] px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-cream/70"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-cream/70">
              <a
                className="link-underline inline-flex items-center gap-1.5 hover:text-teal"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                className="link-underline inline-flex items-center gap-1.5 hover:text-teal"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                className="link-underline inline-flex items-center gap-1.5 hover:text-teal"
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
              >
                Résumé <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.08}>
              <div className="paper-card tape p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                    At a glance
                  </span>
                  <MapPin size={15} className="text-terracotta" />
                </div>
                <dl className="mt-5 space-y-3.5">
                  {FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-4 border-b border-line/50 pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="text-[0.68rem] uppercase tracking-[0.1em] text-ink-soft/70">
                        {fact.label}
                      </dt>
                      <dd className="text-right font-serif text-[1.05rem] leading-tight text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="paper-card p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  <GraduationCap size={15} className="text-lavender" />
                  Education
                </div>
                <h3 className="mt-3 font-serif text-[1.55rem] leading-tight text-ink">
                  {EDUCATION.school}
                </h3>
                <p className="mt-1 text-[0.82rem] text-ink-soft">
                  {EDUCATION.degree} · {EDUCATION.specialization} ·{" "}
                  {EDUCATION.years}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full bg-ink/[0.05] px-2.5 py-1 text-[0.62rem] font-medium text-ink-soft"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-[22px] border border-cream/15 bg-cream/[0.05] p-6">
                <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
                  <Sparkles size={14} className="text-teal" />
                  Moments worth keeping
                </div>
                <ul className="mt-4 space-y-3">
                  {achievements.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[0.82rem] leading-[1.55] text-cream/65"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
