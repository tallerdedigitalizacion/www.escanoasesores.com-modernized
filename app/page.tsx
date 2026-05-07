import Link from "next/link";
import { CtaBand, ContactSection, HoursPanel, SectionIntro, ServiceGrid, TeamGrid, Testimonials } from "@/components/Sections";
import { assetPath, pages } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <img src={assetPath("/assets/hero-office.jpeg")} alt="" />
        <div className="hero-content">
          <span>Escaño Asesores</span>
          <h1>Tu aliado en el éxito financiero</h1>
          <p>Desde hace más de 40 años, Escaño Asesores se ha posicionado como una de las principales firmas de asesoría contable y fiscal.</p>
          <div className="hero-actions">
            <Link href="/servicios/">Ver servicios</Link>
            <Link href="/abierto/" className="secondary">Solicitar cita</Link>
          </div>
        </div>
      </section>

      <section className="section split">
        <div>
          <SectionIntro
            align="left"
            eyebrow="Sobre nosotros"
            title="Un aliado estratégico para tu empresa"
            text={pages["sobre-nosotros"].description}
          />
          <Link className="text-link" href="/sobre-nosotros/">Leer más</Link>
        </div>
        <div className="image-stack">
          <img src={assetPath("/assets/about-1.jpeg")} alt="" />
          <img src={assetPath("/assets/about-2.jpeg")} alt="" />
        </div>
      </section>

      <section className="section services-preview">
        <SectionIntro title="Servicios" text="Asesoramiento fiscal, laboral, contable y administrativo con una visión integral." />
        <ServiceGrid limit={3} />
        <div className="center-action">
          <Link className="button-link" href="/servicios/">Mostrar más</Link>
        </div>
      </section>

      <section className="section editorial">
        <SectionIntro align="left" eyebrow="Nuestro Trabajo" title="Experiencia y seguimiento cercano" text={pages["nuestro-trabajo"].description} />
        <Link className="text-link" href="/nuestro-trabajo/">Leer más</Link>
      </section>

      <section className="section schedule">
        <SectionIntro title="Nuestros horarios" />
        <HoursPanel />
      </section>

      <section className="section">
        <SectionIntro title="Nuestro equipo" />
        <TeamGrid />
        <div className="center-action">
          <Link className="button-link" href="/equipo/">Mostrar más</Link>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
      <ContactSection />
    </main>
  );
}
