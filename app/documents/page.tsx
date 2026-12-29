"use client";

import Link from "next/link";
import { ArrowLeft, Download, FileText, LockKeyhole } from "lucide-react";
import { documents } from "@/config/documents";
import { useLanguage } from "@/components/LanguageProvider";

export default function DocumentsPage() {
  const { language } = useLanguage();

  const publicDocuments = documents.filter((document) => document.public);

  const text =
    language === "en"
      ? {
          label: "Document Library",
          title: "Professional Documents",
          intro:
            "A curated collection of publicly available professional documents. Additional documents are shared only when appropriate.",
          back: "Back to portfolio",
          download: "Download PDF",
          available: "Available documents",
          privacyTitle: "Privacy first",
          privacyText:
            "Private academic records, certificates and employment documents are not displayed unless explicitly enabled.",
          empty: "No public documents are currently available.",
          footer: "Ranjeetsing Tawar / Document Library",
        }
      : {
          label: "Dokumentenbibliothek",
          title: "Berufliche Dokumente",
          intro:
            "Eine kuratierte Sammlung öffentlich verfügbarer beruflicher Dokumente. Weitere Unterlagen werden bei Bedarf gezielt geteilt.",
          back: "Zurück zum Portfolio",
          download: "PDF herunterladen",
          available: "Verfügbare Dokumente",
          privacyTitle: "Datenschutz zuerst",
          privacyText:
            "Private Studienunterlagen, Zertifikate und Arbeitsdokumente werden nur angezeigt, wenn sie ausdrücklich freigegeben sind.",
          empty: "Derzeit sind keine öffentlichen Dokumente verfügbar.",
          footer: "Ranjeetsing Tawar / Dokumentenbibliothek",
        };

  return (
    <main className="min-h-screen bg-[#ffffff] px-4 py-4 text-[#151515] md:px-8 md:py-6">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex items-center justify-between border-b border-black/15 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] transition-opacity hover:opacity-55"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            {text.back}
          </Link>

          <span className="font-editorial text-xl">Ranjeetsing Tawar</span>
        </header>

        <section className="grid gap-8 py-16 md:grid-cols-[0.7fr_1.3fr] md:py-24">
          <p className="eyebrow text-[#151515]">01 — {text.label}</p>

          <div>
            <h1 className="max-w-4xl font-editorial text-6xl leading-[0.9] tracking-[-0.05em] md:text-8xl">
              {text.title}
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-black/60 md:text-base">
              {text.intro}
            </p>
          </div>
        </section>

        <section className="border-t border-black/15 py-10 md:py-14">
          <div className="flex items-end justify-between gap-6">
            <p className="eyebrow text-[#151515]">{text.available}</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-black/45">
              {String(publicDocuments.length).padStart(2, "0")} /{" "}
              {String(documents.length).padStart(2, "0")}
            </p>
          </div>

          {publicDocuments.length === 0 ? (
            <p className="mt-10 font-editorial text-3xl text-black/50">
              {text.empty}
            </p>
          ) : (
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {publicDocuments.map((document, index) => (
                <article
                  key={document.id}
                  className="group flex min-h-[220px] flex-col justify-between border border-black/15 bg-[#ffffff] p-6 transition-colors hover:bg-[#ffffff] hover:text-[#151515] md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-editorial text-4xl leading-none opacity-60">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <FileText
                      size={23}
                      strokeWidth={1.3}
                      className="opacity-60"
                    />
                  </div>

                  <div className="mt-10">
                    <p className="text-[9px] font-bold uppercase tracking-[0.13em] opacity-55">
                      {document.category[language]}
                    </p>

                    <h2 className="mt-3 font-editorial text-3xl leading-[0.96] tracking-[-0.03em]">
                      {document.title[language]}
                    </h2>

                    <a
                      href={document.file}
                      download
                      className="mt-6 inline-flex items-center gap-2 border-b border-current/40 pb-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      <Download size={14} strokeWidth={1.5} />
                      {text.download}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="mb-12 flex gap-4 border-l-2 border-[#151515] bg-[#ffffff] p-5 md:mb-16">
          <LockKeyhole
            size={20}
            strokeWidth={1.4}
            className="mt-0.5 shrink-0 text-[#151515]"
          />
          <div>
            <p className="eyebrow text-[#151515]">{text.privacyTitle}</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-black/60">
              {text.privacyText}
            </p>
          </div>
        </aside>

        <footer className="border-t border-black/15 py-6 text-[9px] font-bold uppercase tracking-[0.13em] text-black/45">
          {text.footer}
        </footer>
      </div>
    </main>
  );
}