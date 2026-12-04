import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import BrushCursor from "./components/BrushCursor";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Nav from "./components/Nav";
import ProjectModal from "./components/ProjectModal";
import Toolkit from "./components/Toolkit";
import Works from "./components/Works";
import type { Project } from "./data";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.localStorage.getItem("ayushi-theme") === "dark"
    ? "dark"
    : "light";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    window.localStorage.setItem("ayushi-theme", theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0B0B0B" : "#F2F0ED");
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-[-100px] z-[200] rounded-lg bg-lavender px-4 py-2 text-sm font-semibold text-[#111111] transition focus:top-4"
      >
        Skip to content
      </a>

      <div className="grain" aria-hidden="true" />
      <BrushCursor />
      <Nav theme={theme} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero />
        <About />
        <Toolkit onOpenProject={openProject} />
        <Works onOpenProject={openProject} />
        <Journey />
        <Contact />
      </main>

      <ProjectModal project={selectedProject} onClose={closeProject} />
    </>
  );
}
