import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import { copy, isLocale, locales, siteUrl } from "@/lib/i18n";
import { socials } from "@/data/socials";

type Props = { params: Promise<{ lang: string }> };
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es", "x-default": "/en" },
    },
    title:
      lang === "en"
        ? "Hugo Fernández Díez — Software Engineering, AI & Automation"
        : "Hugo Fernández Díez — Ingeniería de software, IA y automatización",
    description:
      lang === "en"
        ? "Computer Engineering student at Universidad de Deusto and AI & Software Engineer Intern at Alkimiads. Two internal apps delivered to Enchanted Parks (USA), used by about 200 workers. Top 3 selection for the in-person final of the Gipuzkoa AI Hackathon 2026."
        : "Estudiante de Ingeniería Informática en la Universidad de Deusto y AI & Software Engineer Intern en Alkimiads. Dos apps internas entregadas a Enchanted Parks (EE. UU.), usadas por unos 200 trabajadores. Top 3 seleccionados para la final presencial del Gipuzkoa AI Hackathon 2026.",
    openGraph: {
      locale: lang === "en" ? "en_US" : "es_ES",
      url: `${siteUrl}/${lang}`,
    },
  };
}
export default async function LocalePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Hugo Fernández Díez",
      url: `${siteUrl}/${lang}`,
      email: "hugofdezdiez@gmail.com",
      sameAs: [socials.github, socials.linkedin],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidad de Deusto",
      },
      jobTitle: "AI & Software Engineer Intern",
      worksFor: { "@type": "Organization", name: "Alkimiads" },
      knowsAbout: [
        "Software Development",
        "Computer Engineering",
        "Web Development",
        "Artificial Intelligence",
        "Process Automation",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Hugo Fernández Díez",
      url: siteUrl,
      inLanguage: ["en", "es"],
      description: copy[lang].role,
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Portfolio locale={lang} />
    </>
  );
}
