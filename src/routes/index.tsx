import { createFileRoute } from "@tanstack/react-router";
import { HERO_BANNERS } from "@/lib/hero-banners";
import socialImage from "@/assets/sau-inicio-social.jpg.asset.json";

import {
  AboutSection,
  BrandEssence,
  CommitmentsBand,
  CtaBand,
  HeroSection,
  LixiviadosHighlight,
  MissionVision,
  ProductsSection,
  SectorsSection,
  SeguimientoSection,
  ServicesGrid,
  ValueProp,
} from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAU Ingeniería | Tratamiento y optimización de agua en Colombia" },
      {
        name: "description",
        content:
          "Empresa barranquillera con presencia en gran parte de Colombia: optimizamos PTAP y PTAR, tratamos aguas residuales y lixiviados, y suministramos insumos químicos.",
      },
      {
        property: "og:title",
        content: "SAU Ingeniería | Tratamiento y optimización de agua en Colombia",
      },
      {
        property: "og:description",
        content:
          "Optimizamos lo que ya tienes y multiplicamos sus resultados: agua potable, aguas residuales, lixiviados, MBBR e insumos químicos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sauingenieria.co/" },
      { name: "geo.region", content: "CO-ATL" },
      { name: "geo.placename", content: "Barranquilla" },
      { property: "og:image", content: `https://sauingenieria.co${socialImage.url}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "SAU Ingeniería — tratamiento de agua" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `https://sauingenieria.co${socialImage.url}` },
      { name: "twitter:image:alt", content: "SAU Ingeniería — tratamiento de agua" },
    ],
    links: [
      { rel: "canonical", href: "https://sauingenieria.co/" },
      {
        rel: "preload",
        as: "image",
        href: HERO_BANNERS[0]!.mobile,
        imageSrcSet: HERO_BANNERS[0]!.mobile,
        media: "(max-width: 767px)",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "image",
        href: HERO_BANNERS[0]!.desktop,
        imageSrcSet: HERO_BANNERS[0]!.desktop,
        media: "(min-width: 768px)",
        fetchPriority: "high",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Soluciones Ambientales Unificadas SAS",
          alternateName: "SAU Ingeniería",
          areaServed: "CO",
          telephone: "+573015162267",
          email: "ventas@sauingenieria.co",
          slogan: "innovación, sostenibilidad y economía",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Cra 46 #84-8",
            addressLocality: "Barranquilla",
            addressRegion: "Atlántico",
            addressCountry: "CO",
          },
          description:
            "Soluciones técnicas, químicas y biotecnológicas para tratamiento de agua, aguas residuales, lixiviados y optimización de procesos industriales.",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSection />
      <ValueProp />
      <ServicesGrid />
      <SeguimientoSection />
      <LixiviadosHighlight />
      <AboutSection />
      <MissionVision />
      <SectorsSection />
      <ProductsSection />
      <BrandEssence />
      <CommitmentsBand />
      <CtaBand />
    </>
  );
}
