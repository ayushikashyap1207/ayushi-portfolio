import {
  ArrowUp,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROFILE } from "../data";
import { FlowerMark } from "./Doodles";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import StarField from "./StarField";

const contactRows = [
  {
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    Icon: Mail,
  },
  {
    label: "Phone",
    value: PROFILE.phoneDisplay,
    href: `tel:${PROFILE.phoneTel}`,
    Icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/ayushikashyap1207",
    href: PROFILE.github,
    Icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ayushi1207",
    href: PROFILE.linkedin,
    Icon: Linkedin,
  },
  {
    label: "Résumé",
    value: "Download the PDF",
    href: PROFILE.resume,
    Icon: FileText,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="band-dark relative overflow-hidden pt-24 sm:pt-28 lg:pt-36">
      <StarField variant="dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-lavender/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-20 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl"
      />

      <div className="wrap relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              index="05"
              label="Contact"
              title={
                <>
                  Let's make something
                  <br />
                  <em>worth keeping.</em>
                </>
              }
              note="say hello"
              intro="I'm looking for 2027 new-grad AI/ML roles where I can own a system end to end — from the model and the eval to the interface someone actually uses. I'd also love to hear about interesting side projects, hard problems, or teams building something thoughtful."
              dark
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-lavender px-5 py-3 text-[0.8rem] font-semibold text-[#211C24] transition hover:-translate-y-0.5 hover:bg-terracotta"
              >
                <Mail size={15} /> Email me
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-[0.8rem] font-semibold text-cream transition hover:-translate-y-0.5 hover:border-teal hover:text-teal"
              >
                Download résumé <ArrowUpRight size={15} />
              </a>
            </div>

            <p className="hand mt-6 text-[1.35rem] text-cream/45">
              usually replies with a doc link or a diagram
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="paper-card p-2 sm:p-3">
              <div className="flex items-center justify-between px-4 pb-2 pt-3">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/55">
                  The direct lines
                </span>
                <MapPin size={14} className="text-terracotta" />
              </div>

              <div className="divide-y divide-line/50">
                {contactRows.map(({ label, value, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 px-4 py-4 transition hover:bg-ink/[0.03]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lavender/10 text-lavender transition group-hover:bg-lavender group-hover:text-[#211C24]">
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-soft/50">
                        {label}
                      </span>
                      <span className="block truncate text-[0.86rem] font-medium text-ink">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-ink-soft/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lavender"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <footer className="mt-20 border-t border-cream/10 py-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <a href="#home" className="flex items-center gap-2.5 text-cream">
              <FlowerMark className="h-6 w-6 text-lavender" />
              <span className="font-serif text-[1.15rem]">
                Ayushi <em className="text-lavender">Kashyap</em>
              </span>
            </a>

            <p className="text-[0.66rem] uppercase tracking-[0.14em] text-cream/35">
              AI/ML engineer · RAG · computer vision · Bengaluru
            </p>

            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-cream/45 transition hover:text-teal"
            >
              Back to top <ArrowUp size={13} />
            </a>
          </div>

          <p className="mt-6 text-[0.62rem] tracking-[0.06em] text-cream/30">
            © 2026 Ayushi Kashyap. Built with React, TypeScript, and a
            suspicious amount of chai.
          </p>
        </footer>
      </div>
    </section>
  );
}
