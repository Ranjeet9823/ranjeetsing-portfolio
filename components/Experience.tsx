"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { experiences } from "@/config/experience";
import { useLanguage } from "@/components/LanguageProvider";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /*
   * On desktop, cards move visually from left to right as the visitor
   * scrolls vertically. The first blank spacer ensures card 01 begins
   * at the left of the viewport rather than off-screen.
   */
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);

  const text =
    language === "en"
      ? {
          label: "04 — Career Chapters",
          title: "Professional Journey",
          subtitle:
            "A continuing journey through data, reporting, technology and practical problem-solving.",
          location: "Location",
          responsibilities: "Selected responsibilities",
          scroll: "Scroll to explore",
          mobileHint: "Swipe to explore",
          logoPlaceholder: "Company mark",
        }
      : {
          label: "04 — Berufliche Kapitel",
          title: "Beruflicher Werdegang",
          subtitle:
            "Eine fortlaufende Reise durch Daten, Reporting, Technologie und praktische Problemlösung.",
          location: "Standort",
          responsibilities: "Ausgewählte Aufgaben",
          scroll: "Scrollen zum Entdecken",
          mobileHint: "Wischen zum Entdecken",
          logoPlaceholder: "Unternehmenszeichen",
        };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#ffffff] text-[#151515] md:h-[310vh]"
    >
      {/* Desktop: sticky scroll-driven horizontal sequence */}
      <div className="relative hidden md:sticky md:top-0 md:flex md:h-screen md:flex-col md:overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1600px] items-end justify-between px-8 pt-28">
          <div>
            <p className="eyebrow text-[#F2F2F2]">{text.label}</p>
            <h2 className="mt-4 font-editorial text-6xl leading-[0.9] tracking-[-0.045em] lg:text-8xl">
              {text.title}
            </h2>
          </div>

          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#151515]/50">
            {text.scroll}
            <ArrowDownRight size={15} strokeWidth={1.5} />
          </div>
        </div>

        <p className="mx-auto mt-6 w-full max-w-[1600px] px-8 text-sm leading-6 text-[#151515]/55">
          {text.subtitle}
        </p>

        <motion.div
  style={{ x }}
  className="absolute left-0 right-0 top-[28%] flex w-max gap-6"
>
          {/* Creates the intentional first-screen starting space. */}
          <div className="w-[40vw] shrink-0" />

          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              language={language}
              text={text}
            />
          ))}

          <div className="w-[10vw] shrink-0" />
        </motion.div>
      </div>

      {/* Mobile: native touch-friendly horizontal snap carousel */}
      <div className="px-4 py-24 md:hidden">
        <p className="eyebrow text-[#F2F2F2]">{text.label}</p>
        <h2 className="mt-4 font-editorial text-5xl leading-[0.92] tracking-[-0.045em]">
          {text.title}
        </h2>
        <p className="mt-6 max-w-md text-sm leading-7 text-[#151515]/60">
          {text.subtitle}
        </p>

        <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2F2F2]">
          {text.mobileHint} →
        </p>

        <div className="mt-5 -mr-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pr-4">
          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              language={language}
              text={text}
              mobile
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type ExperienceCardProps = {
  experience: (typeof experiences)[number];
  language: "en" | "de";
  text: {
    location: string;
    responsibilities: string;
    logoPlaceholder: string;
  };
  mobile?: boolean;
};

function ExperienceCard({
  experience,
  language,
  text,
  mobile = false,
}: ExperienceCardProps) {
  return (
    <article
      className={`flex shrink-0 snap-center flex-col border border-black/15 p-6 md:p-8 ${
        experience.accentClass
      } ${mobile ? "w-[85vw] min-h-[540px]" : "h-[500px] w-[min(650px,48vw)]"}`}
    >
      <div className="border-b border-current/20 pb-5">
        <span className="font-editorial text-4xl leading-none opacity-70">
          {experience.number}
        </span>

        {/* Placeholder only: no fabricated company logos. */}
        
      </div>

      <div className="mt-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-65">
          {experience.period}
        </p>

        <h3 className="mt-3 font-editorial text-4xl leading-[0.92] tracking-[-0.035em]">
          {experience.company}
        </h3>

        <p className="mt-3 text-sm font-semibold">{experience.position[language]}</p>

        <div className="mt-4 flex items-center gap-2 text-xs opacity-70">
          <MapPin size={14} strokeWidth={1.5} />
          {experience.location[language]}
        </div>

        <p className="mt-5 max-w-xl text-sm leading-6 opacity-75">
          {experience.description[language]}
        </p>
      </div>

      <div className="mt-auto border-t border-current/20 pt-5">
        <p className="text-[9px] font-bold uppercase tracking-[0.14em] opacity-60">
          {text.responsibilities}
        </p>

        <ul className="mt-3 space-y-2">
          {experience.responsibilities[language].slice(0, 2).map((item) => (
            <li key={item} className="flex gap-2 text-xs leading-5 opacity-80">
              <span aria-hidden="true">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}