import Link from "next/link";
import { assetPath, contact, navigation } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Escaño Asesores">
        <img src={assetPath("/assets/logo-escano-asesores.jpeg")} alt="Escaño Asesores" />
      </Link>
      <input className="nav-toggle" type="checkbox" id="nav-toggle" aria-label="Abrir menú" />
      <label className="menu-button" htmlFor="nav-toggle">
        <span />
        Menú
      </label>
      <nav className="main-nav" aria-label="Menú principal">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <img src={assetPath("/assets/logo-escano-asesores.jpeg")} alt="" className="footer-logo" />
        <p>Imágenes proporcionadas por <a href="https://pexels.com/">Pexels</a></p>
      </div>
      <div>
        <strong>Contacto</strong>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
      </div>
      <div>
        <strong>Dirección</strong>
        <span>{contact.address}</span>
        <button className="cookie-link" type="button">Cookies</button>
      </div>
    </footer>
  );
}

export function CookieBar() {
  return (
    <aside className="cookie-bar" aria-label="Aviso de cookies">
      <p>Utilizamos cookies para permitir un correcto funcionamiento y seguro en nuestra página web, y para ofrecer la mejor experiencia posible al usuario.</p>
      <div>
        <button type="button">Aceptar solo lo necesario</button>
        <button type="button">Aceptar todo</button>
      </div>
    </aside>
  );
}

export function WhatsAppButton() {
  return (
    <a className="whatsapp" href={contact.whatsapp} aria-label="Contactar por WhatsApp">
      WA
    </a>
  );
}

export function DemoRibbon() {
  return <div className="demo-ribbon">Demo visual - formularios no habilitados</div>;
}
