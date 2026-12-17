import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { TECH_LABELS } from "../data";
import type { Project } from "../data";
import ProjectCover from "./ProjectCover";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

function StudyBlock({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="flex items-baseline gap-2.5">
        <span className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-[#111111]/35">
          {index}
        </span>
        <span className="font-serif text-[1.55rem] leading-none text-[#111111]">
          {title}
        </span>
      </h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function ProjectLinks({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live site`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#E4580B] px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-[#B53D08]"
        >
          <ExternalLink size={14} aria-hidden="true" /> Open live site
        </a>
      ) : null}
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title} on GitHub`}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/20 px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-[#111111]/80 transition hover:border-[#111111] hover:text-[#111111]"
      >
        <Github size={14} aria-hidden="true" /> View repository
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  const study = project?.caseStudy;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[120] overflow-y-auto bg-[#111111]/70 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="modal-scroll relative mx-auto my-3 w-full max-w-4xl overflow-hidden rounded-[26px] bg-[#F2F0ED] text-[#111111] shadow-2xl sm:my-8"
            initial={{ opacity: 0, y: 32, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-[#111111]/15 bg-[#F2F0ED]/90 text-[#111111] backdrop-blur transition hover:bg-[#111111] hover:text-[#F2F0ED]"
            >
              <X size={18} />
            </button>

            <ProjectCover project={project} />

            <div className="p-6 sm:p-9">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#111111]/40">
                Case study · {project.number} · {project.date}
              </p>

              <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2
                    id="project-modal-title"
                    className="display text-[clamp(2.5rem,5.6vw,4.2rem)] text-[#111111]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#111111]/50">
                    {project.kicker}
                  </p>
                </div>
                <span className="rounded-full bg-[#6B7280]/25 px-3.5 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-[#111111]">
                  {project.metric}
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-[0.94rem] leading-[1.8] text-[#111111]/65">
                {project.description}
              </p>

              {study ? (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
                  <div className="space-y-7">
                    <StudyBlock index="01" title="The problem">
                      <p className="text-[0.88rem] leading-[1.8] text-[#111111]/65">
                        {study.problem}
                      </p>
                    </StudyBlock>

                    <StudyBlock index="02" title="The approach">
                      <ul className="space-y-2.5">
                        {study.approach.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[0.86rem] leading-[1.65] text-[#111111]/65"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B53D08]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </StudyBlock>

                    <StudyBlock index="03" title="What I owned">
                      <ul className="space-y-2.5">
                        {study.contribution.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[0.86rem] leading-[1.65] text-[#111111]/65"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4580B]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </StudyBlock>

                    <StudyBlock index="04" title="The result">
                      <div className="flex flex-wrap gap-2">
                        {study.results.map((result) => (
                          <span
                            key={result}
                            className="rounded-full border border-[#111111]/10 bg-[#E5E2DD]/70 px-3 py-1.5 text-[0.68rem] text-[#111111]/70"
                          >
                            {result}
                          </span>
                        ))}
                      </div>
                    </StudyBlock>
                  </div>

                  <aside className="h-fit rounded-2xl border border-[#111111]/10 bg-[#E5E2DD]/55 p-5">
                    <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-[#111111]/40">
                      Architecture
                    </p>
                    <ol className="mt-4 space-y-0">
                      {study.architecture.map((step, index) => (
                        <li
                          key={step.label}
                          className="relative border-l border-[#111111]/15 pb-4 pl-4 last:pb-0"
                        >
                          <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-[#E4580B]" />
                          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#111111]/75">
                            {index + 1}. {step.label}
                          </p>
                          <p className="mt-0.5 text-[0.72rem] leading-[1.5] text-[#111111]/50">
                            {step.note}
                          </p>
                        </li>
                      ))}
                    </ol>

                    <p className="mt-6 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-[#111111]/40">
                      Stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((id) => (
                        <span
                          key={id}
                          className="rounded-full border border-[#111111]/10 bg-[#F2F0ED] px-2.5 py-1 text-[0.62rem] text-[#111111]/70"
                        >
                          {TECH_LABELS[id] ?? id}
                        </span>
                      ))}
                    </div>

                    <ProjectLinks project={project} className="mt-6" />
                  </aside>
                </div>
              ) : (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
                  <div>
                    <StudyBlock index="01" title="Project notes">
                      <ul className="space-y-2.5">
                        {(project.highlights.length > 0
                          ? project.highlights
                          : [project.description]
                        ).map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[0.86rem] leading-[1.65] text-[#111111]/65"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B53D08]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </StudyBlock>

                    <StudyBlock index="02" title="Stack">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((id) => (
                          <span
                            key={id}
                            className="rounded-full border border-[#111111]/10 bg-[#E5E2DD]/70 px-2.5 py-1 text-[0.64rem] text-[#111111]/70"
                          >
                            {TECH_LABELS[id] ?? id}
                          </span>
                        ))}
                      </div>
                    </StudyBlock>
                  </div>

                  <aside className="h-fit rounded-2xl border border-[#111111]/10 bg-[#E5E2DD]/55 p-5">
                    <p className="hand text-[1.4rem] leading-tight text-[#111111]/60">
                      {project.note ?? "A smaller build from the log."}
                    </p>
                    <ProjectLinks project={project} className="mt-5" />
                  </aside>
                </div>
              )}

              <div className="mt-10 flex justify-center border-t border-[#111111]/10 pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#111111]/20 px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#111111]/70 transition hover:border-[#111111] hover:text-[#111111]"
                >
                  Close case study
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
