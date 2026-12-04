import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, PROFILE } from "../data";
import { FlowerMark } from "./Doodles";
import ThemeToggle from "./ThemeToggle";

type NavProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

export default function Nav({ theme, onToggleTheme }: NavProps) {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: [0, 0.2, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div className="wrap pt-3 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between gap-3 rounded-full border border-line/60 bg-paper/80 px-3.5 py-2 backdrop-blur-xl transition-shadow sm:px-5 ${
            scrolled ? "shadow-paper" : "shadow-none"
          }`}
        >
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Ayushi Kashyap, back to top"
          >
            <FlowerMark className="h-6 w-6 text-lavender" />
            <span className="font-serif text-[1.08rem] tracking-tight text-ink">
              Ayushi <em className="text-lavender">Kashyap</em>
            </span>
          </a>

          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="nav-link"
                data-active={active === link.id}
                aria-current={active === link.id ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.72rem] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-lavender hover:text-[#211C24] sm:inline-flex"
            >
              Résumé <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line/70 px-3.5 py-2 text-[0.72rem] font-semibold text-ink transition hover:border-lavender hover:text-lavender lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={15} /> Menu
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[59] bg-paper/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="wrap flex min-h-full flex-col pb-10 pt-24">
              <div className="flex items-center justify-between">
                <span className="hand text-2xl text-ink-soft">
                  where to next?
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line/70 text-ink"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-8 flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between border-b border-line/50 py-4"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * index + 0.05 }}
                  >
                    <span className="font-serif text-[2.1rem] leading-none text-ink transition group-hover:text-lavender">
                      {link.label}
                    </span>
                    <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/60">
                      0{index + 1}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-4 pt-10">
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[0.76rem] font-semibold text-paper"
                >
                  Download résumé <ArrowUpRight size={14} />
                </a>
                <p className="hand text-xl text-ink-soft">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
