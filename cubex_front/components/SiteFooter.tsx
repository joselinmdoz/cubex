import Image from "next/image";
import Link from "next/link";
import {
  site,
  whatsappUrl,
  mapsUrl,
  categories,
  navItems,
} from "@/lib/site";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  WhatsApp,
} from "@/components/icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="footer-cta" data-reveal>
          <div>
            <p className="footer-kicker">Estés donde estés,</p>
            <h2>tu familia está a un mensaje.</h2>
          </div>
          <a
            href={whatsappUrl(
              "Hola, quiero hacer un pedido para mi familia en Cuba."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-navy"
          >
            <WhatsApp />
            Escríbenos
            <ArrowUpRight />
          </a>
        </div>

        <div className="footer-main" data-reveal>
          <div className="footer-brand">
            <Image
              src="/images/cubex-logo.png"
              alt="CUBEX"
              width={160}
              height={156}
              className="footer-logo"
            />
            <p>
              Alimentos, aseo, electrodomésticos y combos para tu familia en
              Cuba.
            </p>
            <span className="footer-tag">Pedidos desde el exterior y desde Cuba</span>
          </div>

          <div className="footer-col">
            <h3>Explorar</h3>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Productos</h3>
            <ul>
              {categories.map((category) => (
                <li key={category.title}>
                  <Link href="/#productos">{category.title}</Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl(
                    "Hola, quiero armar un combo para mi familia."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Combos a tu medida
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h3>Contacto</h3>
            <ul>
              <li>
                <a href={site.phoneHref} className="footer-contact-strong">
                  <Phone />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <Mail />
                  {site.email}
                </a>
              </li>
              <li className="footer-address">
                <MapPin />
                <span>{site.address}</span>
              </li>
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-link"
                >
                  Ver en Google Maps
                  <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" data-reveal="fade">
          <p>© 2026 CUBEX. Todos los derechos reservados.</p>
          <div className="footer-legal-links">
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/terminos">Términos</Link>
          </div>
          <p className="footer-signature">Hecho para acercar familias.</p>
        </div>
      </div>
    </footer>
  );
}
