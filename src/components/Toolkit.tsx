import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { PROJECTS, SKILL_GROUPS, TECH_LABELS } from "../data";
import type { Project } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import StarField from "./StarField";

type ToolkitProps = {
  onOpenProject: (project: Project) => void;
};

const accentStyles = {
  lavender: {
    text: "text-lavender",
    dot: "bg-lavender",
    soft: "bg-lavender/10",
    border: "border-lavender/35",
    hover: "hover:border-lavender/60",
  },
  terracotta: {
    text: "text-terracotta",
    dot: "bg-terracotta",
    soft: "bg-terracotta/10",
    border: "border-terracotta/35",
    hover: "hover:border-terracotta/60",
  },
  teal: {
    text: "text-teal",
    dot: "bg-teal",
    soft: "bg-teal/10",
    border: "border-teal/35",
    hover: "hover:border-teal/60",
  },
} as const;

export default function Toolkit({ onOpenProject }: ToolkitProps) {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const activeGroup =
    SKILL_GROUPS.find((group) => group.id === activeId) ?? SKILL_GROUPS[0];
  const activeStyle = accentStyles[activeGroup.accent];
  const relatedProjects = activeGroup.projects
    .map((id) => PROJECTS.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));

  return (
    <section id="toolkit" className="relative overflow-hidden py-24 sm:py-28 lg:py-36">
      <StarField />
      <div className="wrap relative z-10">
        <Reveal>
          <SectionHeading
            index="02"
            label="Technical toolkit"
            title={
              <>
                Tools, models,
                <br />
                <em>systems.</em>
              </>
            }
            note="the stack behind the systems"
            intro="Five working categories, the libraries inside each one, and the projects where they actually earned their place."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-12">
          <Reveal className="min-w-0">
            <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0">
              {SKILL_GROUPS.map((group, index) => {
                const style = accentStyles[group.accent];
                const isActive = group.id === activeGroup.id;

                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveId(group.id)}
                    aria-pressed={isActive}
                    className={`group flex min-w-[190px] items-center justify-between rounded-2xl border px-4 py-4 text-left transition lg:min-w-0 ${
                      isActive
                        ? "border-ink/15 bg-ink text-paper shadow-paper"
                        : "border-line/50 bg-transparent text-ink hover:border-line hover:bg-ink/[0.035]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[0.6rem] font-semibold uppercase tracking-[0.18em] ${
                          isActive ? "text-paper/50" : "text-ink-soft/50"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="font-serif text-[1.25rem] leading-none">
                        {group.title}
                      </span>
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? style.dot : "bg-line group-hover:bg-ink/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className={`relative overflow-hidden rounded-[26px] border bg-surface p-6 shadow-paper sm:p-8 ${activeStyle.border}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl ${activeStyle.soft}`}
                />

                <div className="relative">
                  <p
                    className={`text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${activeStyle.text}`}
                  >
                    {activeGroup.kicker}
                  </p>
                  <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                    <h3 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-none text-ink">
                      {activeGroup.title}
                    </h3>
                    <span className="hand -rotate-2 text-[1.25rem] text-ink-soft/70">
                      {activeGroup.items.length} tools in the stack
                    </span>
                  </div>
                  <p className="mt-4 max-w-2xl text-[0.94rem] leading-[1.75] text-ink-soft">
                    {activeGroup.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeGroup.items.map((id) => (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line/60 bg-paper/60 px-3.5 py-2 text-[0.7rem] font-medium text-ink transition hover:border-lavender/50 hover:text-lavender"
                      >
                        <Plus size={10} className={activeStyle.text} />
                        {TECH_LABELS[id] ?? id}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-line/60 pt-5">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/55">
                      Seen in
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                      {relatedProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="group inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-ink transition hover:text-lavender"
                        >
                          {project.title}
                          <ArrowUpRight
                            size={13}
                            className="text-ink-soft/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lavender"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
