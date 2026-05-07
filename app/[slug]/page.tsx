import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, HoursPanel, SectionIntro, ServiceGrid, TeamGrid } from "@/components/Sections";
import { assetPath, PageSlug, pages } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as PageSlug];
  return page
    ? {
        title: `${page.title} | Escaño Asesores`,
        description: page.description
      }
    : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug as PageSlug];

  if (!page) {
    notFound();
  }

  return (
    <main>
      <section className="page-hero">
        <div>
          <span>{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
        {page.image ? <img src={page.image} alt="" /> : null}
      </section>

      {slug === "servicios" ? (
        <section className="section">
          <ServiceGrid />
        </section>
      ) : null}

      {slug === "equipo" ? (
        <section className="section">
          <TeamGrid />
        </section>
      ) : null}

      {slug === "abierto" ? (
        <section className="section schedule">
          <HoursPanel />
        </section>
      ) : null}

      {slug === "sobre-nosotros" ? (
        <section className="section gallery-row">
          <img src={assetPath("/assets/about-1.jpeg")} alt="" />
          <img src={assetPath("/assets/about-2.jpeg")} alt="" />
          <img src={assetPath("/assets/service-planning.jpeg")} alt="" />
        </section>
      ) : null}

      {slug === "nuestro-trabajo" ? (
        <section className="section article-body">
          {page.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <img src={assetPath("/assets/work-meeting.jpeg")} alt="" />
        </section>
      ) : null}

      <CtaBand />
    </main>
  );
}
