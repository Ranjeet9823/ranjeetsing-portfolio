export type Project = {
  id: string;
  number: string;
  imageClass: string;
  tags: string[];
  title: {
    en: string;
    de: string;
  };
  description: {
    en: string;
    de: string;
  };
  details: {
    en: string;
    de: string;
  };
};

export const projects: Project[] = [
  {
    id: "product-sales-forecasting",
    number: "01",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "Product Sales Forecasting",
      de: "Produktabsatzprognose",
    },
    description: {
      en: "Machine-learning forecasting of future product sales based on historical data.",
      de: "Machine-Learning-Prognose zukünftiger Produktverkäufe auf Grundlage historischer Daten.",
    },
    details: {
      en: "A project focused on analysing historical sales data and applying forecasting methods to estimate future product sales.",
      de: "Ein Projekt zur Analyse historischer Verkaufsdaten und zur Anwendung von Prognosemethoden für zukünftige Produktverkäufe.",
    },
    tags: [
      "Python",
      "Machine Learning",
      "ARIMA",
      "XGBoost",
      "Random Forest",
      "Data Visualisation",
    ],
  },
  {
    id: "agriculture-4",
    number: "02",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "Agriculture 4.0 – Sensor Data Analytics & Forecasting",
      de: "Landwirtschaft 4.0 – Sensordatenanalyse & Prognose",
    },
    description: {
      en: "IoT sensor-data analytics, weather integration and forecasting for agricultural environmental conditions.",
      de: "Analyse von IoT-Sensordaten, Wetterintegration und Prognosen für landwirtschaftliche Umweltbedingungen.",
    },
    details: {
      en: "Work included collecting, cleaning, transforming and aggregating IoT sensor data; developing automated Python pipelines; integrating weather forecasts through APIs; and building Firebase/Firestore dashboard visualisations for historical and current data, risk indicators and insights.",
      de: "Die Arbeit umfasste die Erfassung, Bereinigung, Transformation und Aggregation von IoT-Sensordaten, automatisierte Python-Datenpipelines, die Integration von Wettervorhersagen über APIs sowie Firebase/Firestore-Dashboard-Visualisierungen für historische und aktuelle Daten, Risikoindikatoren und Erkenntnisse.",
    },
    tags: [
      "Python",
      "IoT Sensor Data",
      "Weather APIs",
      "Firebase",
      "Firestore",
      "Forecasting",
    ],
  },
  {
    id: "artwork-tracking",
    number: "03",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "Smart Artwork Tracking & Security System",
      de: "Intelligentes Kunstwerk-Tracking- & Sicherheitssystem",
    },
    description: {
      en: "An IoT prototype for tracking and securing museum objects through sensors, GPS and a connected dashboard.",
      de: "Ein IoT-Prototyp zur Ortung und Sicherung von Museumsobjekten durch Sensoren, GPS und ein vernetztes Dashboard.",
    },
    details: {
      en: "An IoT prototype developed with Hypatia ESP32-S3, GPS, MPU6050, BME280, Wi-Fi and MicroPython. Features included GPS tracking, movement and shock detection, environmental data collection, HTTP telemetry transmission, a React/Firebase dashboard, secure login, live map tracking and geofencing.",
      de: "Ein IoT-Prototyp mit Hypatia ESP32-S3, GPS, MPU6050, BME280, WLAN und MicroPython. Die Funktionen umfassten GPS-Ortung, Bewegungs- und Stoßerkennung, Umgebungsdatenerfassung, HTTP-Telemetrieübertragung, ein React/Firebase-Dashboard, sichere Anmeldung, Live-Kartenverfolgung und Geofencing.",
    },
    tags: [
      "ESP32-S3",
      "GPS",
      "MicroPython",
      "React",
      "Firebase",
      "Geofencing",
    ],
  },
  {
    id: "ecommerce-dashboard",
    number: "04",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "E-Commerce Sales Dashboard",
      de: "E-Commerce-Vertriebsdashboard",
    },
    description: {
      en: "A Power BI dashboard for visualising sales data, customer trends and key performance indicators.",
      de: "Ein Power-BI-Dashboard zur Visualisierung von Verkaufsdaten, Kundentrends und wichtigen Leistungskennzahlen.",
    },
    details: {
      en: "An interactive business intelligence dashboard focused on presenting sales performance, customer trends and KPIs in a clear reporting experience.",
      de: "Ein interaktives Business-Intelligence-Dashboard mit Fokus auf der klaren Darstellung von Vertriebsleistung, Kundentrends und KPIs.",
    },
    tags: ["Power BI", "Excel", "KPI Reporting", "Data Visualisation"],
  },
  {
    id: "customer-behaviour",
    number: "05",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "Customer Behavior Dashboard",
      de: "Kundenverhaltens-Dashboard",
    },
    description: {
      en: "An interactive dashboard for analysing purchasing behaviour and supporting data-driven business decisions.",
      de: "Ein interaktives Dashboard zur Analyse des Kaufverhaltens und zur Unterstützung datenbasierter Geschäftsentscheidungen.",
    },
    details: {
      en: "A project using PostgreSQL and Python to explore customer behaviour and communicate relevant insights through an interactive dashboard.",
      de: "Ein Projekt mit PostgreSQL und Python zur Analyse des Kundenverhaltens und zur Kommunikation relevanter Erkenntnisse über ein interaktives Dashboard.",
    },
    tags: ["Python", "PostgreSQL", "Data Analysis", "Dashboard Development"],
  },
  {
    id: "slope-detection",
    number: "06",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "Slope Detection System",
      de: "Hangneigungserkennungssystem",
    },
    description: {
      en: "A camera-based system for detecting and analysing slope inclinations.",
      de: "Ein kamerabasiertes System zur Erkennung und Analyse von Hangneigungen.",
    },
    details: {
      en: "A system developed using Arduino Nicla Vision and OpenCV for camera-based slope detection and analysis.",
      de: "Ein System mit Arduino Nicla Vision und OpenCV zur kamerabasierten Erkennung und Analyse von Hangneigungen.",
    },
    tags: ["Arduino Nicla Vision", "OpenCV", "Computer Vision"],
  },
  {
    id: "license-plate-recognition",
    number: "07",
    imageClass: "bg-[#ffffff]",
    title: {
      en: "Car License Plate Recognition System",
      de: "Fahrzeugkennzeichenerkennungssystem",
    },
    description: {
      en: "A camera-based system for automatic vehicle license-plate recognition and evaluation.",
      de: "Ein kamerabasiertes System zur automatischen Erkennung und Auswertung von Fahrzeugkennzeichen.",
    },
    details: {
      en: "A computer-vision project developed with NVIDIA Jetson Nano and Python for automated vehicle license-plate recognition.",
      de: "Ein Computer-Vision-Projekt mit NVIDIA Jetson Nano und Python zur automatischen Fahrzeugkennzeichenerkennung.",
    },
    tags: ["NVIDIA Jetson Nano", "Python", "Computer Vision"],
  },
];