"use client";

import { useEffect, useState } from "react";
import { Download, Mail, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { translations } from "@/config/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const cvLink =
  language === "de" ? siteConfig.links.cvGerman : siteConfig.links.cvEnglish;
  const { contact, name, role } = siteConfig;

  const menuLinks = [
    { label: t.menu.introduction, href: "#top", number: "01" },
    { label: t.menu.projects, href: "#projects", number: "02" },
    { label: t.menu.motivation, href: "#motivation", number: "03" },
    { label: t.menu.experience, href: "#experience", number: "04" },
    { label: t.menu.skills, href: "#skills", number: "05" },
    { label: t.menu.languages, href: "#languages", number: "06" },
    { label: t.menu.gallery, href: "#gallery", number: "07" },
    { label: t.menu.contact, href: "#contact", number: "08" },
  ];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8 md:pt-6">
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between border border-black/10 bg-[#ffffff] px-4 py-3 backdrop-blur-md md:px-6">
          <a href="#top" className="leading-none" aria-label="Go to homepage">
            <span className="block font-editorial text-xl font-semibold md:text-2xl">
              {name}
            </span>

            <span className="mt-1 block max-w-[190px] text-[8px] font-bold uppercase tracking-[0.1em] text-black/55 md:max-w-none md:text-[10px]">
              {role}
            </span>
          </a>

          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.12em] md:gap-6">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              className="flex items-center gap-2 transition-opacity hover:opacity-60"
            >
              <Menu size={16} strokeWidth={1.5} />
              <span className="hidden sm:inline">{t.nav.menu}</span>
            </button>

            <a
              href={cvLink}
target="_blank"
rel="noreferrer"
              className="hidden transition-opacity hover:opacity-60 md:inline"
            >
              {t.nav.downloadCv}
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="hidden transition-opacity hover:opacity-60 md:inline"
            >
              {t.nav.emailMe}
            </a>

            <div className="flex items-center border-l border-black/15 pl-3 text-[10px] font-bold uppercase tracking-[0.12em] md:pl-6">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-label="Switch language to English"
                aria-pressed={language === "en"}
                className={language === "en" ? "text-black" : "text-black/40"}
              >
                EN
              </button>

              <span className="mx-1 text-black/35">/</span>

              <button
                type="button"
                onClick={() => setLanguage("de")}
                aria-label="Sprache auf Deutsch wechseln"
                aria-pressed={language === "de"}
                className={language === "de" ? "text-black" : "text-black/40"}
              >
                DE
              </button>
            </div>
          </div>
        </nav>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#ffffff] px-4 py-4 text-[#151515] md:px-8 md:py-6"
          role="dialog"
          aria-modal="true"
          aria-label="Website navigation"
        >
          <div className="mx-auto flex min-h-full max-w-[1600px] flex-col">
            <div className="flex items-start justify-between border-b border-[#ffffff]/20 pb-4">
              <div>
                <p className="font-editorial text-2xl">{name}</p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#F2F2F2]">
                  {t.nav.menuJourney}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="flex items-center gap-2 border border-[#ffffff]/25 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
              >
                {t.nav.close}
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.4fr_0.6fr]">
              <nav aria-label="Main menu">
                <ul className="space-y-1">
                  {menuLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-baseline gap-4 border-b border-[#ffffff]/15 py-3 transition-colors hover:border-[#F2F2F2]"
                      >
                        <span className="w-6 text-[10px] font-bold tracking-widest text-[#F2F2F2]">
                          {link.number}
                        </span>

                        <span className="font-editorial text-3xl leading-none tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl md:text-5xl">
                          {link.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <aside className="border-t border-[#ffffff]/20 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="eyebrow text-[#F2F2F2]">{t.nav.quickActions}</p>

                <div className="mt-5 flex flex-col items-start gap-3">
                  <a
  href={cvLink}
  target="_blank"
  rel="noreferrer"
  className="inline-flex items-center gap-2 bg-[#ffffff] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#151515]"
>
  <Download size={14} strokeWidth={1.5} />
  {t.nav.downloadCv}
</a>

                                            <a
                    href="/documents"
                    className="hidden transition-opacity hover:opacity-60 lg:inline"
                >
                    Documents
                  </a>

                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-xs text-[#151515]/80 transition-colors hover:text-[#F2F2F2]"
                  >
                    <Mail size={15} strokeWidth={1.5} />
                    {t.nav.emailMe}
                  </a>

                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-2 text-xs text-[#151515]/80 transition-colors hover:text-[#F2F2F2]"
                  >
                    <Phone size={15} strokeWidth={1.5} />
                    {t.nav.callMe}
                  </a>
                </div>

                <div className="mt-10">
                    <a
  href="/documents"
  onClick={() => setIsOpen(false)}
  className="mt-8 inline-flex border-b border-[#F2F2F2]/60 pb-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#F2F2F2] transition-opacity hover:opacity-60"
>
  Document Library →
</a>
                  <p className="eyebrow text-[#F2F2F2]">{t.nav.basedIn}</p>
                  <p className="mt-2 font-editorial text-2xl">
                    {contact.location}
                  </p>
                </div>
              </aside>
            </div>

            <div className="flex justify-between border-t border-[#ffffff]/20 pt-4 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]/50">
              <span>{name}</span>
              <span>{t.nav.portfolioLabel}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}