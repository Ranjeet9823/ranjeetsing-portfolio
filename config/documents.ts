export type PortfolioDocument = {
  id: string;
  title: {
    en: string;
    de: string;
  };
  category: {
    en: string;
    de: string;
  };
  file: string;
  public: boolean;
};

export const documents: PortfolioDocument[] = [
  {
  id: "cv-english",
  title: {
    en: "Curriculum Vitae — English",
    de: "Lebenslauf — Englisch",
  },
  category: {
    en: "Professional Profile",
    de: "Berufliches Profil",
  },
  file: "/documents/ranjeetsing-tawar-cv-en.pdf",
  public: true,
},
{
  id: "cv-german",
  title: {
    en: "Curriculum Vitae — German",
    de: "Lebenslauf — Deutsch",
  },
  category: {
    en: "Professional Profile",
    de: "Berufliches Profil",
  },
  file: "/documents/ranjeetsing-tawar-cv-de.pdf",
  public: true,
},
  {
    id: "motivation-letter",
    title: {
      en: "Motivation Letter",
      de: "Motivationsschreiben",
    },
    category: {
      en: "Application Document",
      de: "Bewerbungsunterlage",
    },
    file: "/documents/motivation-letter.pdf",
    public: false,
  },
  {
    id: "masters-enrolment",
    title: {
      en: "Master's Enrolment Certificate",
      de: "Immatrikulationsbescheinigung Master",
    },
    category: {
      en: "Academic Document",
      de: "Akademisches Dokument",
    },
    file: "/documents/masters-enrolment-certificate.pdf",
    public: false,
  },
  {
    id: "academic-transcript",
    title: {
      en: "Academic Transcript",
      de: "Notenspiegel",
    },
    category: {
      en: "Academic Document",
      de: "Akademisches Dokument",
    },
    file: "/documents/academic-transcript.pdf",
    public: false,
  },
  {
    id: "bachelors-degree",
    title: {
      en: "Bachelor's Degree Certificate",
      de: "Bachelorzeugnis",
    },
    category: {
      en: "Academic Document",
      de: "Akademisches Dokument",
    },
    file: "/documents/bachelors-degree-certificate.pdf",
    public: false,
  },
  {
    id: "hochschule-reference",
    title: {
      en: "Hochschule Emden/Leer Work Reference",
      de: "Arbeitszeugnis Hochschule Emden/Leer",
    },
    category: {
      en: "Professional Experience",
      de: "Berufserfahrung",
    },
    file: "/documents/hochschule-emden-leer-reference.pdf",
    public: false,
  },
  {
    id: "ltimindtree-reference",
    title: {
      en: "LTIMindtree Work Reference",
      de: "Arbeitszeugnis LTIMindtree",
    },
    category: {
      en: "Professional Experience",
      de: "Berufserfahrung",
    },
    file: "/documents/ltimindtree-reference.pdf",
    public: false,
  },
  {
    id: "technical-certificates",
    title: {
      en: "Technical Certificates",
      de: "Technische Zertifikate",
    },
    category: {
      en: "Certificates",
      de: "Zertifikate",
    },
    file: "/documents/technical-certificates.pdf",
    public: false,
  },
];