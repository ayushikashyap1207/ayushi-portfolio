import {
  ArrowDown,
  ArrowUpRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE, STATS } from "../data";
import { FlowerMark, Sparkle, Squiggle } from "./Doodles";
import Reveal from "./Reveal";
import StarField from "./StarField";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <StarField />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-[420px] w-[420px] rounded-full bg-lavender/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-[38%] h-[320px] w-[320px] rounded-full bg-terracotta/10 blur-3xl"
      />
      <FlowerMark
        aria-hidden="true"
        className="pointer-events-none absolute right-[7%] top-24 hidden h-24 w-24 rotate-12 text-lavender/25 lg:block"
      />

      <div className="wrap relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="hand text-[1.7rem] leading-none text-terracotta">
                  hello, I'm
                </span>
                <Squiggle className="h-4 w-16 text-terracotta/60" />
              </div>

              <h1 className="display mt-2 text-[clamp(4.3rem,9.2vw,8.4rem)]">
                Ayushi
                <br />
                <em>Kashyap</em>
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft sm:text-[0.7rem] sm:tracking-[0.2em]">
                <span>AI/ML engineer</span>
                <span className="hidden h-1 w-1 rounded-full bg-terracotta sm:block" />
                <span>LLM &amp; GenAI</span>
                <span className="hidden h-1 w-1 rounded-full bg-teal sm:block" />
                <span>Python developer</span>
              </div>

              <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.8] text-ink-soft sm:text-[1.08rem]">
                {PROFILE.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.8rem] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-lavender hover:text-[#111111]"
                >
                  See selected work <ArrowDown size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[0.8rem] font-semibold text-ink transition hover:-translate-y-0.5 hover:border-lavender hover:text-lavender"
                >
                  Download résumé <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/50 bg-teal/10 px-4 py-2 text-[0.72rem] font-medium text-ink">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                  </span>
                  {PROFILE.availability}
                </span>

                <div className="flex items-center gap-2">
                  {[
                    { href: PROFILE.github, label: "GitHub", Icon: Github },
                    { href: PROFILE.linkedin, label: "LinkedIn", Icon: Linkedin },
                    { href: `mailto:${PROFILE.email}`, label: "Email", Icon: Mail },
                  ].map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      aria-label={label}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line/70 text-ink-soft transition hover:border-lavender hover:bg-lavender hover:text-[#111111]"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative">
            <div className="relative mx-auto max-w-[470px]">
              <div
                aria-hidden="true"
                className="absolute -inset-7 rounded-[48%] bg-lavender/15 blur-2xl"
              />

              <div className="tape relative rounded-t-[240px] rounded-b-[30px] border border-ink/10 bg-surface p-3.5 shadow-lift sm:p-4">
                <div className="relative overflow-hidden rounded-t-[220px] rounded-b-[20px] bg-lavender/10">
                  <img
                    src="/ayushi-portrait.jpg"
                    alt="Portrait of Ayushi Kashyap"
                    width="470"
                    height="520"
                    className="h-[390px] w-full object-cover object-center sm:h-[440px]"
                    style={{
                      filter:
                        "grayscale(1) sepia(0.55) saturate(1.35) contrast(1.06) brightness(1.05)",
                    }}
                    decoding="async"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B53D08]/20 via-transparent to-[#E4580B]/20 mix-blend-multiply"
                  />
                </div>

                <div className="absolute -left-4 top-[28%] rotate-[-5deg] rounded-xl border border-line/70 bg-paper px-4 py-3 shadow-paper sm:-left-8">
                  <span className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                    <MapPin size={13} className="text-terracotta" />
                    Based in
                  </span>
                  <p className="mt-1 font-serif text-[1.15rem] leading-none text-ink">
                    Bengaluru, India
                  </p>
                </div>

                <div className="absolute -right-4 bottom-[18%] rotate-[4deg] rounded-xl border border-line/70 bg-paper px-4 py-3 shadow-paper sm:-right-8">
                  <span className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                    <GraduationCap size={13} className="text-lavender" />
                    Studying at
                  </span>
                  <p className="mt-1 font-serif text-[1.15rem] leading-none text-ink">
                    VIT Bhopal · 2027
                  </p>
                </div>
              </div>

              <Sparkle className="absolute -right-2 -top-7 h-10 w-10 rotate-12 text-terracotta" />
              <span className="hand absolute -bottom-12 left-2 block -rotate-2 text-[1.45rem] text-ink-soft sm:left-6">
                currently: making AI a little more human
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-24 sm:mt-28 lg:mt-32">
          <dl className="grid grid-cols-2 divide-y divide-line/60 border-y border-line/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-3 py-6 sm:px-7 sm:py-7">
                <dd className="font-serif text-[2.5rem] leading-none text-ink sm:text-[3rem]">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-6 flex items-center justify-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/60">
          <Sparkles size={12} className="text-lavender" />
          scroll for the whole story
          <Sparkles size={12} className="text-terracotta" />
        </div>
      </div>
    </section>
  );
}
