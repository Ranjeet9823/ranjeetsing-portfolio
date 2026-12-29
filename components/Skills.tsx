"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

const skillGroups = [
  {
    number: "01",
    title: {
      en: "Programming & Databases",
      de: "Programmierung & Datenbanken",
    },
    skills: [
      "Python",
      "Core Java",
      "C#",
      "Pandas",
      "NumPy",
      "SQL",
      "Microsoft SQL Server",
      "PostgreSQL",
    ],
  },
  {
    number: "02",
    title: {
      en: "Business Intelligence & Visualisation",
      de: "Business Intelligence & Visualisierung",
    },
    skills: [
      "Power BI",
      "Tableau",
      "Advanced Excel",
      "Power Query",
      "Pivot Tables",
      "Data Visualisation",
      "KPI Reporting",
    ],
  },
  {
    number: "03",
    title: {
      en: "Data Practice & Collaboration",
      de: "Datenpraxis & Zusammenarbeit",
    },
    skills: [
      "Data Quality",
      "Data Validation",
      "Data Governance",
      "Git",
      "GitHub",
      "Jira",
      "Confluence",
    ],
  },
  {
    number: "04",
    title: {
      en: "Web, Cloud & Connected Systems",
      de: "Web, Cloud & vernetzte Systeme",
    },
    skills: [
      "React",
      "Firebase",
      "Firestore",
      "REST/HTTP",
      "JSON",
      "ESP32-S3",
      "MicroPython",
    ],
  },
];

export default function Skills() {
  const { language } = useLanguage();

  const text =
    language === "en"
      ? {
          label: "05 — Beyond the Numbers",
          title: "Beyond the Numbers",
          intro:
            "The tools I use, the mindset I bring to my work, and the interests that continue to shape how I learn and grow.",

          skillsLabel: "Skills & Tools",

          interestsLabel: "Personal Interests",
          interestsTitle: "Curiosity beyond the screen.",
          interestsText:
            "Outside of data and technology, I enjoy cricket and staying active through gym training. These interests have taught me discipline, consistency and the value of working steadily towards a goal.",

          editable: "Personal interests",
        }
      : {
          label: "05 — Mehr als Zahlen",
          title: "Mehr als Zahlen",
          intro:
            "Die Tools, die ich nutze, die Haltung, die ich in meine Arbeit einbringe, und die Interessen, die prägen, wie ich lerne und mich weiterentwickle.",

          skillsLabel: "Fähigkeiten & Tools",

          interestsLabel: "Persönliche Interessen",
          interestsTitle: "Neugier über den Bildschirm hinaus.",
          interestsText:
            "Neben Daten und Technologie interessiere ich mich für Cricket und bleibe durch Training im Fitnessstudio aktiv. Diese Interessen haben mir Disziplin, Beständigkeit und den Wert vermittelt, kontinuierlich auf ein Ziel hinzuarbeiten.",

          editable: "Persönliche Interessen",
        };

  return (
    <section
      id="skills"
      className="bg-[#ffffff] px-4 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Main heading */}
        <div className="grid gap-8 border-b border-black/15 pb-12 md:grid-cols-[0.7fr_1.3fr] md:pb-16">
          <Reveal>
            <p className="eyebrow text-[#151515]">{text.label}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-4xl font-editorial text-5xl leading-[0.92] tracking-[-0.045em] sm:text-6xl md:text-8xl">
              {text.title}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-black/60 md:text-base">
              {text.intro}
            </p>
          </Reveal>
        </div>

        {/* Skills & Tools heading */}
        <div className="mt-14 md:mt-20">
          <Reveal>
            <div className="border-b border-black/15 pb-4">
              <p className="eyebrow text-[#151515]">
                {text.skillsLabel}
              </p>

              <h3 className="mt-3 font-editorial text-4xl leading-none tracking-[-0.03em] md:text-5xl">
                {text.skillsLabel}
              </h3>
            </div>
          </Reveal>

          {/* Skill cards */}
          <div className="mt-6 grid border-l border-t border-black/15 md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.number} delay={index * 0.08}>
                <article className="group min-h-[250px] border-b border-r border-black/15 p-6 transition-colors hover:bg-[#ffffff] hover:text-[#151515] md:p-8">
                  <div className="flex items-start justify-between">
                    <span className="font-editorial text-3xl leading-none opacity-55">
                      {group.number}
                    </span>

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.4}
                      className="opacity-50 transition-transform duration-300 group-hover:rotate-45"
                    />
                  </div>

                  <h3 className="mt-9 max-w-sm font-editorial text-3xl leading-[0.98] tracking-[-0.03em] md:text-4xl">
                    {group.title[language]}
                  </h3>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-current/25 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.08em] opacity-75 transition-opacity group-hover:opacity-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Personal interests */}
        <Reveal
          delay={0.15}
          y={32}
          className="mt-20 grid gap-10 border-t border-black/15 pt-12 lg:grid-cols-[0.8fr_1.2fr] md:mt-28 md:pt-16"
        >
          <div>
            <p className="eyebrow text-[#151515]">{text.interestsLabel}</p>

            <h3 className="mt-5 max-w-md font-editorial text-5xl leading-[0.92] tracking-[-0.04em] md:text-6xl">
              {text.interestsTitle}
            </h3>

            <p className="mt-6 max-w-md text-sm leading-7 text-black/60">
              {text.interestsText}
            </p>

            
          </div>

          {/* Cricket and gym photographs */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="relative mt-10 aspect-[3/4] overflow-hidden border border-black/15 bg-[#ffffff] p-3 md:mt-16">
              <div className="relative h-full overflow-hidden border border-black/10">
                <Image
                  src="/images/gallery/Cricket-new.png"
                  alt="Cricket"
                  fill
                  sizes="(max-width: 768px) 45vw, 280px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />

                <div className="absolute inset-0 bg-[#ffffff]/10" />

                <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515] drop-shadow-md">
                  Cricket
                </span>
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden border border-black/15 bg-[#ffffff] p-3">
              <div className="relative h-full overflow-hidden border border-black/10">
                <Image
                  src="/images/gallery/Gym.png"
                  alt="Gym training"
                  fill
                  sizes="(max-width: 768px) 45vw, 280px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />

                <div className="absolute inset-0 bg-[#ffffff]/10" />

                <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515] drop-shadow-md">
                  Gym
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}