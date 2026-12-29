"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Mail, Phone } from "lucide-react";

import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Motivation from "@/components/Motivation";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Languages from "@/components/Languages";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

import { siteConfig } from "@/config/site";
import { translations } from "@/config/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.9, 1],
    [1, 1, 0.25],
  );

  const leftTextY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const rightTextY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const { language } = useLanguage();
  const t = translations[language];

  const cvLink =
    language === "de"
      ? siteConfig.links.cvGerman
      : siteConfig.links.cvEnglish;

  const { contact, education, images } = siteConfig;

const orbitItems = [
  {
    label: t.hero.professionalIdentity,
    value: t.hero.professionalIdentityValue,
    className: "left-[34%] top-[14%]",
  },
  {
    label: t.hero.education,
    value: t.hero.educationValue,
    className: "right-[34%] top-[14%] text-right",
  },
  {
    label: t.hero.expertise,
    value: t.hero.expertiseValue,
    className: "bottom-[8%] left-[34%]",
  },
  {
    label: t.hero.languages,
    value: t.hero.languagesValue,
    className: "bottom-[8%] right-[34%] text-right",
  },
];

  return (
    <main>
      <Navbar />

      <section
        id="top"
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden px-4 pb-10 pt-28 md:px-8 md:pt-32"
      >
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.15fr_1fr]">
          {/* Left hero content */}
          <motion.div
            style={{ y: leftTextY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <p className="eyebrow text-[#151515]">{t.hero.sectionLabel}</p>

            <div className="my-5 editorial-rule max-w-sm" />

            <h1 className="max-w-md font-editorial text-5xl leading-[0.9] tracking-[-0.045em] sm:text-6xl md:text-7xl">
              {t.hero.title}
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-black/65 md:text-base">
              {t.hero.description}
            </p>

            <a
              href="#projects"
              className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-60"
            >
              {t.hero.exploreJourney}
              <ArrowDownRight size={17} strokeWidth={1.5} />
            </a>
          </motion.div>

          {/* Profile image */}
          <motion.div
  style={{
    scale: imageScale,
    y: imageY,
    opacity: imageOpacity,
  }}
  initial={{ opacity: 0, scale: 0.94 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
  className="order-1 relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden border border-black/15 bg-[#d8ccb9] lg:order-2"
>
  <div className="absolute inset-3 z-10 border border-white/35" />

  <Image
    src={images.profile}
    alt="Portrait of Ranjeetsing Tawar"
    fill
    priority
    sizes="(max-width: 1024px) 90vw, 440px"
    className="object-cover object-center"
  />

  <div className="pointer-events-none absolute inset-0 z-[5] bg-[#263d34]/10" />
</motion.div>

          {/* Right hero content */}
          <motion.div
            style={{ y: rightTextY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="order-3 self-stretch"
          >
            <div className="flex h-full flex-col justify-end lg:pb-10">
              <p className="font-editorial text-3xl leading-none md:text-4xl">
                {t.hero.subtitle}
              </p>

              <p className="mt-5 max-w-sm text-sm leading-7 text-black/60">
                {education.degree}
                <br />
                {education.university}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Orbit information */}
        <motion.div
  style={{ opacity: orbitOpacity }}
  className="pointer-events-none absolute inset-0 z-10 hidden xl:block"
>
          {orbitItems.map((item) => (
            <div
              key={item.label}
              className={`absolute max-w-[180px] border-t border-black/20 pt-2 ${item.className}`}
            >
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-black/45">
                {item.label}
              </p>

              <p className="mt-1 font-editorial text-lg leading-tight">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Hero action buttons */}
        <div className="absolute bottom-5 left-4 right-4 mx-auto flex max-w-[1600px] flex-wrap justify-center gap-2 md:bottom-7 md:justify-end md:px-0">
          <a
            href={cvLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#ffffff] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#151515] transition-colors hover:bg-[#ffffff]"
          >
            <Download size={14} strokeWidth={1.5} />
            {t.nav.downloadCv}
          </a>

          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 border border-black/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
          >
            <Mail size={14} strokeWidth={1.5} />
            {t.nav.emailMe}
          </a>

          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 border border-black/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
          >
            <Phone size={14} strokeWidth={1.5} />
            {t.nav.callMe}
          </a>
        </div>
      </section>

      <Projects />
      <Motivation />
      <Experience />
      <Skills />
      <Languages />
      <Gallery />
      <Contact />
    </main>
  );
}