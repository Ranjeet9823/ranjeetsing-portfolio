"use client";

import { ArrowUpRight, Globe2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

export default function Languages() {
  const { language } = useLanguage();

  const text =
    language === "en"
      ? {
          label: "06 — Communication",
          title: "Languages Connect People",
          intro:
            "Language is more than communication. It is the ability to understand perspectives, collaborate across cultures and build meaningful professional relationships.",
          proficiency: "Level",
          note: "",
          cards: [
            {
              number: "01",
              language: "English",
              level: "C1",
              detail: "Professional communication",
              accent: "bg-[#ffffff] text-[#151515]",
            },
            {
              number: "02",
              language: "German",
              level: "B1",
              detail: "B2 course started",
              accent: "bg-[#ffffff] text-[#151515]",
            },
            {
  number: "03",
  language: "Hindi & Marathi",
  level: "Native",
  detail: "Native languages",
  accent: "bg-[#ffffff] text-[#151515]",
},
          ],
        }
      : {
          label: "06 — Kommunikation",
          title: "Sprachen verbinden Menschen",
          intro:
            "Sprache ist mehr als Kommunikation. Sie ermöglicht es, Perspektiven zu verstehen, kulturübergreifend zusammenzuarbeiten und bedeutungsvolle berufliche Beziehungen aufzubauen.",
          proficiency: "Niveau",
          note: "",
          cards: [
            {
              number: "01",
              language: "Englisch",
              level: "C1",
              detail: "Berufliche Kommunikation",
              accent: "bg-[#ffffff] text-[#151515]",
            },
            {
              number: "02",
              language: "Deutsch",
              level: "B1",
              detail: "B2-Kurs begonnen",
              accent: "bg-[#ffffff] text-[#151515]",
            },
            {
  number: "03",
  language: "Weitere Sprache",
  level: "—",
  detail: "Editierbarer Platzhalter",
  accent: "bg-[#ffffff] text-[#151515]",
},
          ],
        };

  return (
    <section
      id="languages"
      className="bg-[#ffffff] px-4 py-24 text-[#151515] md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Heading */}
        <div className="grid gap-8 border-b border-[#ffffff]/20 pb-12 md:grid-cols-[0.7fr_1.3fr] md:pb-16">
          <Reveal>
            <p className="eyebrow text-[#F2F2F2]">{text.label}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-4xl font-editorial text-5xl leading-[0.92] tracking-[-0.045em] sm:text-6xl md:text-8xl">
              {text.title}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#151515]/70 md:text-base">
              {text.intro}
            </p>
          </Reveal>
        </div>

        {/* Language cards */}
        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
          {text.cards.map((card, index) => (
            <Reveal key={card.number} delay={index * 0.1}>
              <article
                className={`group relative min-h-[350px] overflow-hidden border border-black/15 p-6 transition-transform duration-300 hover:-translate-y-2 md:p-8 ${card.accent}`}
              >
                <div className="absolute -right-8 -top-10 font-editorial text-[13rem] leading-none opacity-10">
                  {card.number}
                </div>

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-60">
                      {card.number} / 03
                    </span>

                    <Globe2
                      size={20}
                      strokeWidth={1.3}
                      className="opacity-60 transition-transform duration-300 group-hover:rotate-12"
                    />
                  </div>

                  <div>
                    <p className="font-editorial text-5xl leading-none tracking-[-0.04em] md:text-6xl">
                      {card.language}
                    </p>

                    <div className="mt-6 flex items-end justify-between border-t border-current/20 pt-5">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.13em] opacity-60">
                          {text.proficiency}
                        </p>

                        <p className="mt-1 font-editorial text-4xl leading-none">
                          {card.level}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.4}
                        className="mb-1 opacity-60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>

                    <p className="mt-5 text-xs leading-5 opacity-70">
                      {card.detail}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        
      </div>
    </section>
  );
}