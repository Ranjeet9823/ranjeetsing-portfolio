import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ranjeetsing Tawar | Data Analyst & Business Intelligence",
    template: "%s | Ranjeetsing Tawar",
  },
  description:
    "Portfolio of Ranjeetsing Tawar, a Data Analyst specialising in Business Intelligence, Power BI, SQL, Python, data visualisation and reporting.",
  keywords: [
    "Ranjeetsing Tawar",
    "Data Analyst",
    "Business Intelligence",
    "Power BI",
    "SQL",
    "Python",
    "Data Analytics",
    "Data Visualisation",
    "Reporting",
    "Germany",
  ],
  authors: [{ name: "Ranjeetsing Tawar" }],
  creator: "Ranjeetsing Tawar",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Ranjeetsing Tawar | Data Analyst & Business Intelligence",
    description:
      "Data Analyst portfolio featuring Business Intelligence, Power BI, SQL, Python and data analytics projects.",
    siteName: "Ranjeetsing Tawar Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable}`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}