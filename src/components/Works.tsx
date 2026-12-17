import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "../data";
import type { Project } from "../data";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import StarField from "./StarField";

type WorksProps = {
  onOpenProject: (project: Project) => void;
};

export default function Works({ onOpenProject }: WorksProps) {
  const featured = PROJECTS.filter((project) => project.featured);
  const archive = PROJECTS.filter((project) => !project.featured);

  return (
    <section id="work" className="band-dark relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <StarField variant="dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-lavender/10 blur-3xl"
      />
      <div className="wrap relative z-10">
        <Reveal>
          <SectionHeading
            index="03"
            label="Selected works"
            title={
              <>
                Seven systems,
                <br />
                <em>shipped end to end.</em>
              </>
            }
            note="the work that left the notebook"
            intro="Each one started with a real problem and ended with a working interface, a measured result, and a repository you can read. Open any card for the story behind it."
            dark
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#111111]/10 bg-[#F2F0ED] text-[#111111] shadow-paper transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E4580B]"
                  aria-label={`Read the ${project.title} case study`}
                >
                  <ProjectCover project={project} />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#111111]/50">
                      <span>{project.year}</span>
                      <span className="h-1 w-1 rounded-full bg-[#B53D08]" />
                      <span>{project.kicker}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-[1.9rem] leading-[1.02] text-[#111111] sm:text-[2.15rem]">
                      {project.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 max-w-[46ch] text-[0.84rem] leading-[1.65] text-[#111111]/65">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                      <span className="rounded-full bg-[#6B7280]/25 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[#111111]">
                        {project.metric}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#111111]/65 transition group-hover:text-[#E4580B]">
                        Read case study
                        <ArrowUpRight
                          size={14}
                          className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/10 px-5 py-3 sm:px-6">
                  <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-[#111111]/40">
                    Open
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/10 bg-[#E5E2DD]/70 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[#111111]/70 transition hover:border-[#B53D08]/40 hover:bg-[#E4580B] hover:text-white"
                      >
                        <ExternalLink size={12} aria-hidden="true" /> Live site
                      </a>
                    ) : null}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/10 bg-[#E5E2DD]/70 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[#111111]/70 transition hover:border-[#B53D08]/40 hover:bg-[#E4580B] hover:text-white"
                    >
                      <Github size={12} aria-hidden="true" /> GitHub
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-cream/10 pt-8">
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-cream/40">
                The archive
              </p>
              <h3 className="mt-2 font-serif text-[2.1rem] leading-none text-cream">
                The rest of the build log.
              </h3>
            </div>
            <a
              href="https://github.com/ayushikashyap1207"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-[0.7rem] font-semibold text-cream/70 transition hover:border-teal hover:text-teal"
            >
              <Github size={14} /> All 18 repositories
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {archive.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4 text-left transition hover:border-teal/40 hover:bg-cream/[0.07]"
                aria-label={`Open ${project.title} details`}
              >
                <div>
                  <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-cream/35">
                    {project.number} / {project.year}
                  </span>
                  <h4 className="mt-1.5 font-serif text-[1.25rem] leading-tight text-cream transition group-hover:text-teal">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-[0.7rem] text-cream/50">{project.kicker}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="mt-0.5 shrink-0 text-cream/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal"
                />
              </button>
            ))}

            <a
              href="https://github.com/ayushikashyap1207"
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-dashed border-cream/15 bg-transparent p-4 text-left transition hover:border-teal/40 hover:bg-cream/[0.04]"
            >
              <div>
                <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-cream/35">
                  The full archive
                </span>
                <h4 className="mt-1.5 font-serif text-[1.25rem] leading-tight text-cream transition group-hover:text-teal">
                  All 18 repositories
                </h4>
                <p className="mt-1 text-[0.7rem] text-cream/50">
                  Coursework, experiments, and works in progress.
                </p>
              </div>
              <Github
                size={16}
                className="mt-0.5 shrink-0 text-cream/35 transition group-hover:text-teal"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
