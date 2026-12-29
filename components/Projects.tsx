"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/config/portfolio";
import { useLanguage } from "@/components/LanguageProvider";
import ProjectVisual from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { language } = useLanguage();

  const text =
    language === "en"
      ? {
          sectionLabel: "02 — Selected Work",
          title: "Projects",
          subtitle:
            "Turning ideas, data and technology into practical solutions.",
          viewProject: "View Project",
          close: "Close",
          overview: "Project Overview",
          technologies: "Technologies",
          previous: "Previous",
          next: "Next",
        }
      : {
          sectionLabel: "02 — Ausgewählte Arbeiten",
          title: "Projekte",
          subtitle:
            "Ideen, Daten und Technologie in praktische Lösungen verwandeln.",
          viewProject: "Projekt ansehen",
          close: "Schließen",
          overview: "Projektübersicht",
          technologies: "Technologien",
          previous: "Zurück",
          next: "Weiter",
        };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const showAdjacentProject = (direction: "previous" | "next") => {
    if (!selectedProject) return;

    const currentIndex = projects.findIndex(
      (project) => project.id === selectedProject.id,
    );

    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % projects.length
        : (currentIndex - 1 + projects.length) % projects.length;

    setSelectedProject(projects[newIndex]);
  };

  return (
    <section
      id="projects"
      className="bg-[#ffffff] px-4 py-24 text-[#151515] md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Section heading */}
        <div className="grid gap-8 border-b border-[#ffffff]/20 pb-12 md:grid-cols-[0.7fr_1.3fr] md:pb-16">
          <Reveal>
            <p className="eyebrow text-[#F2F2F2]">{text.sectionLabel}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-3xl font-editorial text-5xl leading-[0.92] tracking-[-0.045em] sm:text-6xl md:text-8xl">
              {text.title}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#151515]/70 md:text-base">
              {text.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Project cards */}
        <div className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="group">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${text.viewProject}: ${project.title[language]}`}
                  className="block w-full text-left"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden border border-[#ffffff]/20 ${project.imageClass}`}
                  >
                    <div className="absolute inset-3 z-10 border border-black/10" />

                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                      <ProjectVisual
                        projectId={project.id}
                        number={project.number}
                      />
                    </div>

                    <span className="absolute bottom-4 left-4 z-20 text-[10px] font-bold tracking-[0.14em] text-black/55">
                      {project.number} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>

                    <span className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-black/20 text-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#ffffff] group-hover:text-[#151515]">
                      <ArrowUpRight size={17} strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="max-w-md font-editorial text-3xl leading-[0.98] tracking-[-0.03em]">
                      {project.title[language]}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-6 text-[#151515]/65">
                      {project.description[language]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#ffffff]/20 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#F2F2F2]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="mt-6 inline-flex items-center gap-2 border-b border-[#F2F2F2]/60 pb-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#F2F2F2]">
                      {text.viewProject}
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto bg-[#ffffff] px-4 py-4 text-[#151515] md:px-8 md:py-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title[language]}
        >
          <div className="mx-auto min-h-full max-w-[1600px]">
            <div className="flex items-start justify-between border-b border-black/15 pb-4">
              <div>
                <p className="eyebrow text-[#151515]">
                  {selectedProject.number} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </p>

                <p className="mt-2 font-editorial text-2xl">
                  {selectedProject.title[language]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="flex items-center gap-2 border border-black/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
              >
                {text.close}
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
              <div
                className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-black/15 ${selectedProject.imageClass}`}
              >
                <div className="absolute inset-4 z-10 border border-black/10" />

                <div className="absolute inset-0">
                  <ProjectVisual
                    projectId={selectedProject.id}
                    number={selectedProject.number}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <p className="eyebrow text-[#151515]">{text.overview}</p>

                  <h2 className="mt-4 font-editorial text-5xl leading-[0.92] tracking-[-0.04em] md:text-6xl">
                    {selectedProject.title[language]}
                  </h2>

                  <p className="mt-7 max-w-xl text-base leading-8 text-black/65">
                    {selectedProject.description[language]}
                  </p>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-black/55">
                    {selectedProject.details[language]}
                  </p>

                  <div className="mt-10 border-t border-black/15 pt-5">
                    <p className="eyebrow text-[#151515]">
                      {text.technologies}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-black/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.09em]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => showAdjacentProject("previous")}
                    className="border border-black/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
                  >
                    ← {text.previous}
                  </button>

                  <button
                    type="button"
                    onClick={() => showAdjacentProject("next")}
                    className="border border-black/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
                  >
                    {text.next} →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}