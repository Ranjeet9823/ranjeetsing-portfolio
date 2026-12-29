"use client";

import {
  ArrowUpRight,
  Download,
  GitBranch,
  BriefcaseBusiness,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

export default function Contact() {
  const { language } = useLanguage();
const { contact, name } = siteConfig;

const cvLink =
  language === "de" ? siteConfig.links.cvGerman : siteConfig.links.cvEnglish;

  const text =
    language === "en"
      ? {
          label: "08 — Contact",
          title: "Let's Connect",
          intro:
            "Whether you are looking for a data analytics professional, discussing a project, or simply starting a conversation — I would be glad to connect.",
          availability: "Based in Germany · Open to opportunities internationally",
          email: "Email Me",
          call: "Call Me",
          download: "Download CV",
          linkedin: "LinkedIn",
          github: "GitHub",
          location: "Location",
          directContact: "Direct contact",
          online: "Online",
          closing: "Thank you for taking the time to explore my journey.",
          copyright: "© 2026 Ranjeetsing Tawar. All rights reserved.",
          backToTop: "Back to top",
        }
      : {
          label: "08 — Kontakt",
          title: "Kontakt aufnehmen",
          intro:
            "Ob Sie einen Data-Analytics-Experten suchen, ein Projekt besprechen möchten oder einfach ein Gespräch beginnen wollen — ich freue mich auf Ihre Nachricht.",
          availability:
            "In Deutschland ansässig · Offen für internationale Möglichkeiten",
          email: "E-Mail senden",
          call: "Anrufen",
          download: "Lebenslauf herunterladen",
          linkedin: "LinkedIn",
          github: "GitHub",
          location: "Standort",
          directContact: "Direkter Kontakt",
          online: "Online",
          closing:
            "Vielen Dank, dass Sie sich die Zeit genommen haben, meine Reise zu entdecken.",
          copyright: "© 2026 Ranjeetsing Tawar. Alle Rechte vorbehalten.",
          backToTop: "Nach oben",
        };

  const phoneLink = `tel:${contact.phone.replace(/\s/g, "")}`;

  return (
    <section id="contact" className="bg-[#ffffff] px-4 pt-24 md:px-8 md:pt-32">
      <Reveal className="mx-auto max-w-[1600px]" y={32}>
        <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <p className="eyebrow text-[#151515]">{text.label}</p>

          <div>
            <h2 className="font-editorial text-6xl leading-[0.9] tracking-[-0.05em] sm:text-7xl md:text-9xl">
              {text.title}
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-black/65 md:text-base">
              {text.intro}
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-y border-black/15 py-10 md:mt-20 md:grid-cols-[1.1fr_0.9fr] md:py-14">
          <div>
            <p className="eyebrow text-[#151515]">{text.directContact}</p>

            <a
              href={`mailto:${contact.email}`}
              className="mt-5 block w-fit font-editorial text-3xl leading-none tracking-[-0.03em] transition-colors hover:text-[#151515] sm:text-4xl md:text-5xl"
            >
              {contact.email}
            </a>

            <a
              href={phoneLink}
              className="mt-4 block w-fit font-editorial text-3xl leading-none tracking-[-0.03em] transition-colors hover:text-[#151515] sm:text-4xl md:text-5xl"
            >
              {contact.phone}
            </a>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
  href={cvLink}
  target="_blank"
  rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#ffffff] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.13em] text-[#151515] transition-colors hover:bg-[#ffffff]"
              >
                <Download size={15} strokeWidth={1.5} />
                {text.download}
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 border border-black/20 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.13em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
              >
                <Mail size={15} strokeWidth={1.5} />
                {text.email}
              </a>

              <a
                href={phoneLink}
                className="inline-flex items-center gap-2 border border-black/20 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.13em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
              >
                <Phone size={15} strokeWidth={1.5} />
                {text.call}
              </a>
            </div>
          </div>

          <div className="border-t border-black/15 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div>
              <p className="eyebrow text-[#151515]">{text.location}</p>
              <p className="mt-3 flex items-center gap-2 font-editorial text-3xl leading-none">
                <MapPin size={19} strokeWidth={1.4} />
                {contact.location}
              </p>
              <p className="mt-4 max-w-md text-sm leading-6 text-black/55">
                {text.availability}
              </p>
            </div>

            <div className="mt-10">
              <p className="eyebrow text-[#151515]">{text.online}</p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-b border-black/25 pb-1 text-xs font-semibold transition-opacity hover:opacity-55"
                >
                  <BriefcaseBusiness size={16} strokeWidth={1.5} />
                  {text.linkedin}
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-b border-black/25 pb-1 text-xs font-semibold transition-opacity hover:opacity-55"
                >
                  <GitBranch size={16} strokeWidth={1.5} />
                  {text.github}
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between md:py-20">
          <div>
            <p className="max-w-lg font-editorial text-3xl italic leading-[1.05] text-[#151515] md:text-4xl">
              {text.closing}
            </p>

            <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.13em] text-black/45">
              {text.copyright}
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start border-b border-black/30 pb-1 text-[10px] font-bold uppercase tracking-[0.13em] transition-opacity hover:opacity-55 md:self-auto"
          >
            {text.backToTop}
            <ArrowUpRight size={14} strokeWidth={1.5} className="-rotate-45" />
          </a>
        </footer>
      </Reveal>
    </section>
  );
}