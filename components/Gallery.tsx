"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

const galleryItems = [
  {
    id: "01",
    title: {
      en: "Dog",
      de: "Hund",
    },
    image: "/images/gallery/Dog.png",
    color: "bg-[#ffffff]",
    mobileRotation: "-rotate-3",
    baseX: -145,
    baseY: -165,
    expandedX: -225,
    expandedY: -245,
    rotation: -12,
    floatDistance: 6,
    floatDuration: 5.5,
  },
  {
    id: "02",
    title: {
      en: "Trophy",
      de: "Trophäe",
    },
    image: "/images/gallery/Trophy.png",
    color: "bg-[#ffffff]",
    mobileRotation: "rotate-2",
    baseX: 145,
    baseY: -165,
    expandedX: 225,
    expandedY: -245,
    rotation: 12,
    floatDistance: 8,
    floatDuration: 6.2,
  },
  {  
  id: "03",
  title: {
    en: "Travel",
    de: "Reise",
  },
  image: "/images/gallery/Travel.png",
  color: "bg-[#ffffff]",
  mobileRotation: "-rotate-2",
  baseX: -145,
  baseY: 165,
  expandedX: -225,
  expandedY: 245,
  rotation: 10,
  floatDistance: 7,
  floatDuration: 5.8,
  },
  {
    id: "04",
    title: {
      en: "Future Moment",
      de: "Zukünftiger Moment",
    },
    image: "",
    color: "bg-[#ffffff]",
    mobileRotation: "rotate-3",
    baseX: 145,
    baseY: 165,
    expandedX: 225,
    expandedY: 245,
    rotation: -10,
    floatDistance: 7,
    floatDuration: 6.5,
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isGalleryExpanded, setIsGalleryExpanded] = useState(false);
  const { language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const text =
    language === "en"
      ? {
          label: "07 — Life in Frames",
          title: "Moments Beyond Work",
          intro:
            "A collection of places, people, interests and small moments that add perspective to my professional journey.",
          imagePlaceholder: "Photo placeholder",
          edit: "",
          openImage: "Open image",
          close: "Close",
          previous: "Previous",
          next: "Next",
          imageOf: "Image",
          hover: "",
        }
      : {
          label: "07 — Leben in Bildern",
          title: "Momente außerhalb der Arbeit",
          intro:
            "Eine Sammlung von Orten, Menschen, Interessen und kleinen Momenten, die meiner beruflichen Reise eine persönliche Perspektive geben.",
          imagePlaceholder: "Foto-Platzhalter",
          edit: "Weitere Momente werden mit der Zeit ergänzt",
          openImage: "Bild öffnen",
          close: "Schließen",
          previous: "Zurück",
          next: "Weiter",
          imageOf: "Bild",
          hover: "",
        };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % galleryItems.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryItems.length) % galleryItems.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyboard);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const selectedItem =
    selectedIndex === null ? null : galleryItems[selectedIndex];

  const showPrevious = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex - 1 + galleryItems.length) % galleryItems.length,
    );
  };

  const showNext = () => {
    if (selectedIndex === null) return;

    setSelectedIndex((selectedIndex + 1) % galleryItems.length);
  };

  return (
    <>
      <section
        id="gallery"
        className="relative overflow-hidden bg-[#ffffff] px-4 py-24 text-[#151515] md:min-h-[130vh] md:px-8 md:py-32"
      >
        <div className="relative z-10 mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
            <Reveal>
              <p className="eyebrow text-[#F2F2F2]">{text.label}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="max-w-4xl font-editorial text-5xl leading-[0.92] tracking-[-0.045em] sm:text-6xl md:text-8xl">
                {text.title}
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#151515]/65 md:text-base">
                {text.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Desktop scattered photo composition */}
        <div className="relative mx-auto mt-12 hidden h-[760px] max-w-[1400px] md:block">
          <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffffff]/10" />
          <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffffff]/5" />

          {galleryItems.map((item, index) => (
            <GalleryPhoto
              key={item.id}
              item={item}
              language={language}
              text={text}
              expanded={isGalleryExpanded}
              shouldReduceMotion={shouldReduceMotion}
              onClick={() => setSelectedIndex(index)}
            />
          ))}

          <motion.div
            onHoverStart={() => setIsGalleryExpanded(true)}
            onHoverEnd={() => setIsGalleryExpanded(false)}
            whileHover={{ scale: 1.06 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="absolute left-1/2 top-1/2 z-20 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 cursor-default items-center justify-center rounded-full border border-[#F2F2F2]/60 bg-[#ffffff] text-center shadow-2xl"
          >
            <div className="px-5">
              <p className="eyebrow text-[#F2F2F2]">RT / 2026</p>

              <p className="mt-3 font-editorial text-2xl leading-none text-[#151515]">
                Life in
                <br />
                frames.
              </p>

              <p className="mt-3 text-[8px] font-bold uppercase tracking-[0.12em] text-[#151515]/45">
                {text.hover}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mobile grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:hidden">
          {galleryItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${text.openImage}: ${item.title[language]}`}
                className={`relative block aspect-[3/4] w-full overflow-hidden border border-black/15 ${item.color} ${item.mobileRotation}`}
              >
                <GalleryImage
                  item={item}
                  language={language}
                  text={text}
                />
              </button>
            </Reveal>
          ))}
        </div>

        
      </section>

      {/* Full-screen image viewer */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#ffffff] px-4 py-4 text-[#151515] md:px-8 md:py-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${text.imageOf} ${selectedItem.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col">
              <div className="flex items-center justify-between border-b border-[#ffffff]/20 pb-4">
                <div>
                  <p className="eyebrow text-[#F2F2F2]">
                    {text.imageOf} {selectedItem.id} /{" "}
                    {String(galleryItems.length).padStart(2, "0")}
                  </p>

                  <p className="mt-2 font-editorial text-2xl">
                    {selectedItem.title[language]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex items-center gap-2 border border-[#ffffff]/30 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#ffffff] hover:text-[#151515]"
                >
                  {text.close}
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center py-8 md:py-12">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label={text.previous}
                  className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center border border-[#ffffff]/30 transition-colors hover:bg-[#ffffff] hover:text-[#151515] md:left-4"
                >
                  <ChevronLeft size={22} strokeWidth={1.4} />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedItem.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.94, y: 20 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, y: -20 }
                    }
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`relative aspect-[4/5] max-h-[68vh] w-full max-w-[720px] overflow-hidden border border-[#ffffff]/25 shadow-2xl ${selectedItem.color}`}
                  >
                    {selectedItem.image ? (
                      <Image
                        src={selectedItem.image}
                        alt={selectedItem.title[language]}
                        fill
                        sizes="(max-width: 768px) 90vw, 720px"
                        className={
                        
  selectedItem.id === "02" || selectedItem.id === "03"
    ? "object-contain bg-[#ffffff]"
    : "object-cover"
                        }
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center p-8 text-center">
                        <div>
                          <Camera
                            size={34}
                            strokeWidth={1.2}
                            className="mx-auto text-black/50"
                          />

                          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.14em] text-black/50">
                            {text.imagePlaceholder}
                          </p>

                          <p className="mt-4 font-editorial text-8xl leading-none text-black/70">
                            {selectedItem.id}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 border-[16px] border-[#151515]/10" />

                    <span className="absolute bottom-6 left-6 text-[9px] font-bold uppercase tracking-[0.15em] text-[#151515] drop-shadow-md">
                      {selectedItem.title[language]}
                    </span>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label={text.next}
                  className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center border border-[#ffffff]/30 transition-colors hover:bg-[#ffffff] hover:text-[#151515] md:right-4"
                >
                  <ChevronRight size={22} strokeWidth={1.4} />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pb-2">
                {galleryItems.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`${text.imageOf} ${item.id}`}
                    className={`h-2 w-2 rounded-full transition-all ${
                      index === selectedIndex
                        ? "w-7 bg-[#ffffff]"
                        : "bg-[#ffffff] hover:bg-[#ffffff]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

type GalleryPhotoProps = {
  item: (typeof galleryItems)[number];
  language: "en" | "de";
  text: {
    imagePlaceholder: string;
    openImage: string;
  };
  onClick: () => void;
  shouldReduceMotion: boolean | null;
  expanded: boolean;
};

function GalleryPhoto({
  item,
  language,
  text,
  onClick,
  shouldReduceMotion,
  expanded,
}: GalleryPhotoProps) {
  const x = expanded ? item.expandedX : item.baseX;
  const baseY = expanded ? item.expandedY : item.baseY;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`${text.openImage}: ${item.title[language]}`}
      animate={
        shouldReduceMotion
          ? { x, y: baseY, rotate: item.rotation, scale: 1 }
          : {
              x,
              y: [baseY, baseY - item.floatDistance, baseY],
              rotate: item.rotation,
              scale: expanded ? 1.04 : 1,
            }
      }
      transition={{
        x: { type: "spring", stiffness: 110, damping: 17 },
        y: {
          duration: item.floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: { type: "spring", stiffness: 110, damping: 17 },
        scale: { type: "spring", stiffness: 150, damping: 18 },
      }}
      whileHover={{ scale: 1.08, zIndex: 30 }}
      whileTap={{ scale: 0.98 }}
      className={`absolute left-1/2 top-1/2 z-10 h-[250px] w-[205px] -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-black/15 text-left shadow-2xl md:h-[330px] md:w-[265px] ${item.color}`}
    >
      <GalleryImage item={item} language={language} text={text} />
    </motion.button>
  );
}

function GalleryImage({
  item,
  language,
  text,
}: {
  item: (typeof galleryItems)[number];
  language: "en" | "de";
  text: { imagePlaceholder: string };
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {item.image ? (
        <Image
          src={item.image}
          alt={item.title[language]}
          fill
          sizes="(max-width: 768px) 45vw, 265px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center p-4 text-center">
          <div>
            <Camera
              size={22}
              strokeWidth={1.2}
              className="mx-auto text-black/50"
            />

            <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-black/50">
              {text.imagePlaceholder}
            </p>
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-[#ffffff]/10" />

      <span className="absolute left-3 top-3 text-[9px] font-bold tracking-[0.14em] text-[#151515] drop-shadow-md">
        {item.id}
      </span>

      <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#151515] drop-shadow-md">
        {item.title[language]}
      </span>

      <span className="absolute bottom-3 right-3 text-[8px] font-bold uppercase tracking-[0.12em] text-[#151515] drop-shadow-md">
        RT / 2026
      </span>
    </div>
  );
}