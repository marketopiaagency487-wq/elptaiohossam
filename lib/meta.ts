import type { Metadata } from "next";
import type { Project } from "./projects";
import { site } from "./site";

export const projectMeta = (p: Project): Metadata => ({
  title: p.seo.title,
  description: p.seo.description,
  keywords: p.seo.keywords,
  alternates: { canonical: p.path },
  openGraph: { title: p.seo.title, description: p.seo.description, type: "website", locale: "ar_EG", url: p.path, images: [`${p.img}/og.jpg`] },
});

export const projectLd = (p: Project) => ({
  "@context": "https://schema.org",
  "@type": "ApartmentComplex",
  name: `${p.name} — ${p.nameAr}`,
  description: p.seo.description,
  url: `${site.url}${p.path === "/" ? "" : p.path}`,
  address: { "@type": "PostalAddress", addressLocality: p.city, addressCountry: "EG" },
  telephone: `+2${site.phone}`,
});
