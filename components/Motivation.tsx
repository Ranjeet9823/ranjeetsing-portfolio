"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

export default function Motivation() {
  const { language } = useLanguage();

  const text =
    language === "en"
      ? {
          label: "03 — Personal Statement",
          title: "What Drives Me",
          pageNumber: "Chapter 03",
          storyTitle: "Curiosity. Learning. Progress.",
placeholder:
  "What motivates me most is learning something new and finding a way forward when a problem does not have an immediate answer. I enjoy asking questions, exploring different approaches and staying patient until I understand how something works.",
note: "What drives me",
footerNote:
  "I believe that not knowing something is not a limitation—it is the starting point for learning. Whether I am working with data, a new tool or an unfamiliar challenge, I am eager to learn, improve my skills and find practical solutions step by step.",
  quote: "“",
        }
      : {
          label: "03 — Persönliche Perspektive",
          title: "Was mich antreibt",
          pageNumber: "Kapitel 03",
          storyTitle: "Neugier. Lernen. Fortschritt.",
placeholder:
  "Was mich am meisten motiviert, ist etwas Neues zu lernen und einen Weg nach vorne zu finden, wenn ein Problem nicht sofort eine klare Antwort hat. Ich stelle gerne Fragen, probiere unterschiedliche Ansätze aus und bleibe geduldig, bis ich verstehe, wie etwas funktioniert.",
note: "Was mich antreibt",
footerNote:
  "Ich glaube, dass etwas nicht zu wissen keine Grenze ist, sondern der Ausgangspunkt für Lernen. Ob ich mit Daten, einem neuen Tool oder einer unbekannten Herausforderung arbeite – ich bin motiviert zu lernen, meine Fähigkeiten weiterzuentwickeln und Schritt für Schritt praktische Lösungen zu finden.",
  quote: "“",
        };

  return (
    <section
      id="motivation"
      className="bg-[#ffffff] px-4 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="eyebrow text-[#151515]">{text.label}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-editorial text-5xl leading-[0.92] tracking-[-0.045em] sm:text-6xl md:text-8xl">
              {text.title}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={32} className="mt-14 md:mt-20">
          <div className="grid overflow-hidden border border-black/15 bg-[#ffffff] lg:grid-cols-2">
            {/* Left book page */}
            <div className="relative min-h-[430px] border-b border-black/15 px-7 py-8 md:px-12 md:py-12 lg:border-b-0 lg:border-r">
              <span className="absolute left-6 top-2 font-editorial text-[12rem] leading-none text-[#F2F2F2]/70 md:left-10 md:text-[16rem]">
                {text.quote}
              </span>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <p className="eyebrow text-black/45">{text.pageNumber}</p>

                  <div className="my-6 h-px w-full bg-[#ffffff]/15" />

                  <p className="max-w-sm font-editorial text-4xl leading-[0.98] tracking-[-0.035em] md:text-5xl">
                    {text.storyTitle}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-black/40">
                    Ranjeetsing Tawar
                  </p>

                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.13em] text-black/40">
                    03 / 08
                  </p>
                </div>
              </div>
            </div>

            {/* Right book page */}
            <div className="relative flex min-h-[430px] flex-col px-7 py-8 md:px-12 md:py-12">
              <div className="absolute inset-4 border border-black/10" />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <p className="eyebrow text-[#151515]">{text.note}</p>

                  <div className="mt-8 border-l-2 border-[#151515] pl-5 md:pl-7">
                    <p className="max-w-xl font-editorial text-3xl leading-[1.08] tracking-[-0.025em] text-black/70 md:text-4xl">
                      {text.placeholder}
                    </p>
                  </div>
                </div>

                <div className="mt-10 border-t border-black/15 pt-4">
                  <p className="text-xs leading-6 text-black/45">
                    {text.footerNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}