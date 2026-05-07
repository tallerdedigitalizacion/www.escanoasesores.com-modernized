import Link from "next/link";
import { assetPath, contact, services, team, testimonials } from "@/lib/site";

export function SectionIntro({
  eyebrow,
  title,
  text,
  align = "center"
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-intro ${align}`}>
      {eyebrow ? <span>{eyebrow}</span> : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function ServiceGrid({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? services.slice(0, limit) : services;
  return (
    <div className="service-grid">
      {items.map((service) => (
        <article className="service-card" key={service.title}>
          <img src={service.image} alt="" />
          <div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function TeamGrid() {
  return (
    <div className="team-grid">
      {team.map((person) => (
        <article className="team-card" key={person.email}>
          <div className="avatar">{person.initials}</div>
          <div>
            <h3>{person.name}</h3>
            <p>{person.role}</p>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <span>{contact.phoneDisplay}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HoursPanel() {
  return (
    <div className="hours-panel">
      <div>
        <span className="mini-label">Horario</span>
        <p>Lun - Jue: 8:30am - 14:30am y 15:30pm - 17:30pm</p>
        <p>Vie: 8:30am - 14:30am</p>
      </div>
      <div>
        <span className="mini-label">Cita previa</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section className="section contact-section" id="contacto">
      <SectionIntro title="Contacto" text="Solicita cita previa por teléfono o email." />
      <div className="contact-grid">
        <div className="contact-card">
          <span className="mini-label">Dirección</span>
          <p>{contact.address}</p>
          <span className="mini-label">Email</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <div className="contact-card">
          <span className="mini-label">Teléfono</span>
          <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
          <span className="mini-label">Abierto</span>
          <p>Lun - Jue: 8:30am - 14:30am y 15:30pm - 17:30pm</p>
          <p>Viernes: 8:30am - 14:30am</p>
        </div>
      </div>
      <div className="map-frame">
        <iframe src={contact.mapSrc} title="Mapa de Escaño Asesores" loading="lazy" />
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section testimonials">
      <SectionIntro title="Testimonios" />
      <div className="quote-grid">
        {testimonials.map((quote) => (
          <blockquote key={quote}>
            <p>{quote}</p>
            <cite>Reseñas Google</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div>
        <span className="mini-label">Escaño Asesores</span>
        <h2>Un aliado estratégico para tu empresa</h2>
      </div>
      <Link href="/abierto/">Solicitar cita</Link>
    </section>
  );
}
