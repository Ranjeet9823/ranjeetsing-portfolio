export type Experience = {
  id: string;
  number: string;
  period: string;
  location: {
    en: string;
    de: string;
  };
  company: string;
  position: {
    en: string;
    de: string;
  };
  description: {
    en: string;
    de: string;
  };
  responsibilities: {
    en: string[];
    de: string[];
  };
  accentClass: string;
};

export const experiences: Experience[] = [
  {
    id: "syde",
    number: "01",
    period: "11.2026 – Present",
    company: "SYDE Technology",
    location: {
      en: "Florence, Italy",
      de: "Florenz, Italien",
    },
    position: {
      en: "Data Analyst Intern",
      de: "Praktikant Data Analytics",
    },
    description: {
      en: "Data analytics work focused on IoT sensor data, forecasting, automated pipelines and connected dashboards.",
      de: "Datenanalyse mit Fokus auf IoT-Sensordaten, Prognosen, automatisierte Pipelines und vernetzte Dashboards.",
    },
    responsibilities: {
      en: [
        "Collected, cleaned, transformed and aggregated IoT sensor data to analyse environmental conditions and identify trends in agricultural datasets.",
        "Developed automated Python data pipelines for hourly and daily datasets, weather-forecast API integration, irrigation requirements and water-stress indicators.",
        "Developed and integrated a Firebase/Firestore dashboard for historical and current data, weather forecasts, risk indicators and actionable insights.",
      ],
      de: [
        "Erfassung, Bereinigung, Transformation und Aggregation von IoT-Sensordaten zur Analyse von Umweltbedingungen und Identifizierung von Trends in landwirtschaftlichen Datensätzen.",
        "Entwicklung automatisierter Python-Datenpipelines für stündliche und tägliche Datensätze, Wettervorhersage-APIs, Bewässerungsbedarf und Wasserstressindikatoren.",
        "Entwicklung und Integration eines Firebase/Firestore-Dashboards für historische und aktuelle Daten, Wettervorhersagen, Risikoindikatoren und handlungsorientierte Erkenntnisse.",
      ],
    },
    accentClass: "bg-[#ffffff] text-[#151515]",
  },
  {
    id: "hochschule-emden-leer",
    number: "02",
    period: "03.2025 – 08.2025",
    company: "Hochschule Emden/Leer",
    location: {
      en: "Emden, Germany",
      de: "Emden, Deutschland",
    },
    position: {
      en: "Student Assistant – BI & Data Analytics",
      de: "Studentische Hilfskraft – BI & Data Analytics",
    },
    description: {
      en: "Support in information and data management, documentation and administrative information processes.",
      de: "Unterstützung in Informations- und Datenmanagement, Dokumentation sowie administrativen Informationsprozessen.",
    },
    responsibilities: {
      en: [
        "Supported information and data management, including maintaining, structuring and providing administrative and student-related information.",
        "Structured and managed information materials to support data quality, consistency and accessibility.",
        "Created and maintained documentation and supported the coordination of information flows and administrative processes.",
      ],
      de: [
        "Unterstützung bei der Informations- und Datenverwaltung, einschließlich Pflege, Strukturierung und Bereitstellung administrativer und studierendenbezogener Informationen.",
        "Strukturierung und Verwaltung von Informationsmaterialien zur Unterstützung von Datenqualität, Konsistenz und Zugänglichkeit.",
        "Erstellung und Pflege von Dokumentationen sowie Unterstützung bei der Koordination von Informationsabläufen und administrativen Prozessen.",
      ],
    },
    accentClass: "bg-[#ffffff] text-[#151515]",
  },
  {
    id: "ltimindtree",
    number: "03",
    period: "06.2022 – 01.2024",
    company: "LTIMindtree Ltd.",
    location: {
      en: "Pune, India",
      de: "Pune, Indien",
    },
    position: {
      en: "Data Analyst",
      de: "Data Analyst",
    },
    description: {
      en: "Business intelligence, interactive reporting, KPI visualisation and business data analysis.",
      de: "Business Intelligence, interaktives Reporting, KPI-Visualisierung und Analyse von Geschäftsdaten.",
    },
    responsibilities: {
      en: [
        "Developed and maintained more than 10 interactive Power BI dashboards for KPIs, business metrics and sales metrics.",
        "Extracted, structured and analysed large datasets with Excel and Power Query to identify trends, deviations and business insights.",
        "Collaborated with cross-functional teams to translate business requirements into reports and analytics solutions while supporting data validation.",
      ],
      de: [
        "Entwicklung und Pflege von mehr als 10 interaktiven Power-BI-Dashboards für KPIs sowie Geschäfts- und Vertriebskennzahlen.",
        "Extraktion, Strukturierung und Analyse großer Datenmengen mit Excel und Power Query zur Identifizierung von Trends, Abweichungen und Geschäftserkenntnissen.",
        "Zusammenarbeit mit funktionsübergreifenden Teams zur Umsetzung von Geschäftsanforderungen in Reporting- und Analytics-Lösungen sowie Unterstützung bei der Datenvalidierung.",
      ],
    },
    accentClass: "bg-[#ffffff] text-[#151515]",
  },
  {
    id: "techmingles",
    number: "04",
    period: "09.2020 – 06.2022",
    company: "Techmingles IT Solutions Ltd.",
    location: {
      en: "Pune, India",
      de: "Pune, Indien",
    },
    position: {
      en: "Junior Data Analyst",
      de: "Junior Data Analyst",
    },
    description: {
      en: "SQL reporting, Python-based data preparation and reporting-process automation.",
      de: "SQL-Reporting, Python-basierte Datenaufbereitung und Automatisierung von Reporting-Prozessen.",
    },
    responsibilities: {
      en: [
        "Analysed business data using SQL to create reports, identify trends and deviations, and support data-driven business decisions.",
        "Automated data extraction, data preparation and reporting processes using Python, Pandas and NumPy.",
        "Validated datasets to improve data quality and derive actionable insights.",
      ],
      de: [
        "Analyse von Geschäftsdaten mit SQL zur Erstellung von Reports, Identifizierung von Trends und Abweichungen sowie Unterstützung datenbasierter Geschäftsentscheidungen.",
        "Automatisierung von Datenextraktions-, Datenaufbereitungs- und Reporting-Prozessen mit Python, Pandas und NumPy.",
        "Validierung von Datensätzen zur Verbesserung der Datenqualität und Ableitung umsetzbarer Erkenntnisse.",
      ],
    },
    accentClass: "bg-[#ffffff] text-[#151515]",
  },
];