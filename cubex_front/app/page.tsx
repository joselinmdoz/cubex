import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import AudienceTabs from "@/components/AudienceTabs";
import WhatsAppForm from "@/components/WhatsAppForm";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Chat,
  Check,
  Globe,
  Mail,
  MapPin,
  Plus,
  Spark,
  WhatsApp,
} from "@/components/icons";
import {
  benefits,
  categories,
  combos,
  faqs,
  mapsUrl,
  site,
  steps,
  whatsappUrl,
} from "@/lib/site";

const marqueeItems = [
  "Alimentos",
  "Aseo y hogar",
  "Electrodomésticos",
  "Combos",
  "Pedidos por WhatsApp",
  "Desde cualquier lugar",
];

// Five copies keep the track wider than the viewport at the loop point,
// even on wide screens. Keep this in sync with the -20% in globals.css.
const marqueeGroups = 5;

const benefitIcons = {
  chat: Chat,
  globe: Globe,
  box: Box,
  pin: MapPin,
};

const statementWords = [
  "Cada",
  "pedido",
  "es",
  "una",
  "forma",
  "de",
  "decir:",
  "aquí estoy.",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "CUBEX",
  description: site.description,
  telephone: "+5363229500",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressCountry: "CU",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero" id="inicio">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container-x">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-enter hero-enter-1">
                Compras para tu familia en Cuba
              </p>

              <h1 className="hero-title hero-enter hero-enter-2">
                <span>Cerca, aunque</span>
                <span>
                  estés <span className="hero-accent">lejos.</span>
                </span>
              </h1>

              <p className="hero-lead hero-enter hero-enter-3">
                Alimentos, aseo, electrodomésticos y combos para tu familia. Tú
                eliges lo que necesita; nosotros confirmamos disponibilidad,
                total y entrega por WhatsApp.
              </p>

              <div className="hero-actions hero-enter hero-enter-4">
                <a
                  className="btn btn-gold"
                  href={whatsappUrl(
                    "Hola, quiero hacer un pedido para mi familia en Cuba."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp />
                  Hacer un pedido
                  <ArrowUpRight />
                </a>
                <Link className="btn btn-ghost" href="#productos">
                  Ver productos
                  <ArrowRight />
                </Link>
              </div>

              <ul className="hero-meta hero-enter hero-enter-5">
                <li>
                  <Check />
                  Atención directa
                </li>
                <li>
                  <Check />
                  Desde el exterior o desde Cuba
                </li>
                <li>
                  <Check />
                  Combos a tu medida
                </li>
              </ul>
            </div>

            <div className="hero-media hero-enter-media">
              <div className="hero-photo-frame">
                <div className="hero-photo-back" aria-hidden="true" />
                <div className="hero-photo corner-frame">
                  <Image
                    src="/images/hero-market.jpg"
                    alt="Puesto de vegetales frescos con variedad de productos"
                    fill
                    preload
                    sizes="(max-width: 1024px) 92vw, 44vw"
                    quality={85}
                    data-hero-parallax
                  />
                </div>

                <div className="hero-badge" aria-hidden="true">
                  <svg viewBox="0 0 140 140" className="hero-badge-ring">
                    <defs>
                      <path
                        id="badge-circle"
                        d="M70,16 a54,54 0 1,1 0,108 a54,54 0 1,1 0,-108"
                      />
                    </defs>
                    <text>
                      <textPath href="#badge-circle">
                        DE TU CASA A LA SUYA · CUBEX ·
                      </textPath>
                    </text>
                  </svg>
                  <span className="hero-badge-icon">
                    <ArrowUpRight />
                  </span>
                </div>

                <figure className="hero-inset">
                  <div className="hero-inset-photo">
                    <Image
                      src="/images/familia.jpg"
                      alt="Familia unida contemplando el mar al atardecer"
                      fill
                      sizes="220px"
                      quality={80}
                    />
                  </div>
                  <figcaption>
                    <span>Para los que están lejos</span>
                    <Spark />
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: marqueeGroups }, (_, group) => (
            <div className="marquee-group" key={group}>
              {marqueeItems.map((item) => (
                <span className="marquee-unit" key={`${group}-${item}`}>
                  <span className="marquee-item">{item}</span>
                  <Spark className="marquee-sep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section statement" aria-labelledby="statement-title">
        <div className="container-x">
          <div className="statement-head" data-reveal="fade">
            <p className="eyebrow">Lo que nos mueve</p>
            <span className="statement-index">01 / 05</span>
          </div>

          <h2
            className="statement-title"
            id="statement-title"
            data-reveal="words"
          >
            {statementWords.map((word, index) => (
              <span
                key={word}
                className={`statement-word ${index === statementWords.length - 1 ? "statement-accent" : ""}`}
                style={{ "--i": index } as CSSProperties}
              >
                {word}
              </span>
            ))}
          </h2>

          <div className="statement-bottom" data-reveal>
            <p>
              No importa la distancia ni el país desde el que escribas. Lo
              importante es que tu familia reciba lo que necesita y sienta que
              estás cerca.
            </p>
            <Link href="#productos" className="text-link">
              Ver lo que puedes encargar
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section categories" id="productos">
        <div className="container-x">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">El catálogo</p>
              <h2>
                Todo lo de la casa,
                <br />
                en un solo lugar.
              </h2>
            </div>
            <div className="section-head-aside">
              <span className="section-index">02 / 05</span>
              <p>
                Elige una categoría y escríbenos. Te confirmamos disponibilidad
                y precio por WhatsApp antes de cerrar el pedido.
              </p>
            </div>
          </div>

          <div className="categories-grid">
            {categories.map((category, index) => (
              <a
                key={category.title}
                href={whatsappUrl(category.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={`cat-card ${category.wide ? "cat-wide" : "cat-narrow"}`}
                data-reveal
                style={{ "--reveal-shift": `${index * 6}%` } as CSSProperties}
              >
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(max-width: 760px) 92vw, (max-width: 1100px) 50vw, 58vw"
                  quality={80}
                  className="cat-img"
                />
                <div className="cat-top">
                  <span className="cat-index">{category.index}</span>
                  <span className="cat-tag">{category.tag}</span>
                </div>
                <div className="cat-body">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <span className="cat-link">
                    Preguntar por {category.title.toLowerCase()}
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <p className="catalog-note" data-reveal="fade">
            <Spark />
            Los precios y la disponibilidad se confirman por WhatsApp antes de
            cerrar tu pedido.
          </p>
        </div>
      </section>

      <section className="section combos on-dark" id="combos">
        <div className="combos-grid-bg" aria-hidden="true" />
        <div className="container-x">
          <div className="section-head section-head-dark" data-reveal>
            <div>
              <p className="eyebrow">Combos CUBEX</p>
              <h2>
                Una caja armada con
                <br />
                lo que tu familia usa.
              </h2>
            </div>
            <div className="section-head-aside">
              <span className="section-index">03 / 05</span>
              <p>
                Los combos son una base, no una camisa de fuerza. Ajustamos
                productos y cantidades contigo antes de confirmar el pedido.
              </p>
            </div>
          </div>

          <div className="combos-grid">
            {combos.map((combo, index) => (
              <a
                key={combo.title}
                href={whatsappUrl(combo.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="combo-card"
                data-reveal
                style={{ "--reveal-shift": `${index * 6}%` } as CSSProperties}
              >
                <div className="combo-top">
                  <span className="combo-num">{combo.index}</span>
                  <span className="combo-tag">{combo.tag}</span>
                </div>
                <h3>{combo.title}</h3>
                <ul>
                  {combo.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="combo-link">
                  Consultar este combo
                  <ArrowUpRight />
                </span>
              </a>
            ))}

            <a
              href={whatsappUrl(
                "Hola, quiero armar un combo a la medida de mi familia."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="combo-card combo-custom"
              data-reveal
              style={{ "--reveal-shift": "18%" } as CSSProperties}
            >
              <span className="combo-num">04</span>
              <div>
                <span className="combo-tag">100% ajustable</span>
                <h3>Arma el tuyo</h3>
                <p>
                  Dinos qué necesita tu familia y lo armamos desde cero,
                  producto por producto.
                </p>
                <ul>
                  <li>Eliges qué incluir</li>
                  <li>Ajustamos cantidades</li>
                  <li>Confirmamos por WhatsApp</li>
                </ul>
              </div>
              <span className="combo-link">
                Empezar ahora
                <ArrowUpRight />
              </span>
            </a>
          </div>

          <p className="combos-note" data-reveal="fade">
            <Spark />
            Contenido de referencia. La disponibilidad y el precio final se
            confirman por WhatsApp.
          </p>
        </div>
      </section>

      <section className="section steps" id="como-funciona">
        <div className="container-x">
          <div className="steps-layout">
            <div className="steps-intro" data-reveal>
              <p className="eyebrow">Cómo funciona</p>
              <h2>
                Tres pasos.
                <br />
                Cero complicaciones.
              </h2>
              <p className="lead">
                No necesitas una lista perfecta ni saber cómo funciona todo.
                Escríbenos y lo armamos juntos.
              </p>

              <div className="steps-card">
                <Spark className="steps-card-spark" />
                <p>
                  “Si no sabes qué pedir, escríbenos igual. Te ayudamos a
                  encontrar lo que tu familia necesita.”
                </p>
                <span>Equipo CUBEX</span>
                <a
                  href={whatsappUrl(
                    "Hola, no sé bien qué pedir y me gustaría ayuda."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="steps-card-link"
                >
                  <WhatsApp />
                  Escríbenos
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <ol className="steps-list">
              {steps.map((step, index) => (
                <li
                  className="step"
                  key={step.index}
                  data-reveal
                  style={{ "--reveal-shift": `${index * 6}%` } as CSSProperties}
                >
                  <span className="step-num">{step.index}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="benefits" aria-label="Por qué elegir CUBEX">
        <div className="container-x">
          <div className="benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefitIcons[benefit.icon];
              return (
                <div
                  className="benefit"
                  key={benefit.title}
                  data-reveal
                  style={{ "--reveal-shift": `${index * 6}%` } as CSSProperties}
                >
                  <Icon />
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section audience" id="para-ti">
        <div className="container-x">
          <div className="audience-head" data-reveal>
            <div>
              <p className="eyebrow">Para donde estés</p>
              <h2>
                Tú decides.
                <br />
                Nosotros nos adaptamos.
              </h2>
            </div>
            <div className="audience-head-aside">
              <span className="section-index">04 / 05</span>
              <p>
                Compra desde el exterior o coordina directamente en Cuba. El
                proceso cambia de lugar, no de intención.
              </p>
            </div>
          </div>

          <div data-reveal>
            <AudienceTabs />
          </div>
        </div>
      </section>

      <section className="section faq-section" id="preguntas">
        <div className="container-x">
          <div className="faq-layout">
            <div className="faq-aside" data-reveal>
              <p className="eyebrow">Preguntas frecuentes</p>
              <h2>
                Lo que suelen
                <br />
                preguntarnos.
              </h2>
              <p>
                ¿No encuentras tu respuesta? Escríbenos y te ayudamos sin
                compromiso.
              </p>
              <a
                href={whatsappUrl("Hola, tengo una pregunta sobre CUBEX.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Hablar con CUBEX
                <ArrowUpRight />
              </a>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details
                  className="faq-item"
                  key={faq.question}
                  data-reveal
                  style={{ "--reveal-shift": `${index * 4}%` } as CSSProperties}
                >
                  <summary>
                    <span className="faq-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="faq-question">{faq.question}</span>
                    <span className="faq-icon">
                      <Plus />
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact on-dark" id="contacto">
        <div className="container-x">
          <div className="contact-grid">
            <div className="contact-info" data-reveal>
              <p className="eyebrow">Hablemos</p>
              <h2>
                Cuéntanos qué
                <br />
                necesita tu familia.
              </h2>
              <p className="contact-lead">
                Escríbenos por WhatsApp, llámanos o déjanos tu mensaje. Te
                respondemos con lo que necesitas para decidir.
              </p>

              <div className="contact-list">
                <div className="contact-row">
                  <span className="contact-icon">
                    <WhatsApp />
                  </span>
                  <div>
                    <span className="contact-label">WhatsApp y teléfono</span>
                    <a className="contact-value" href={site.phoneHref}>
                      {site.phoneDisplay}
                    </a>
                    <p className="contact-note">
                      Desde el exterior: {site.phoneInternational}.{" "}
                      <a
                        href={whatsappUrl(
                          "Hola, quiero hacer un pedido para mi familia en Cuba."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Abrir WhatsApp
                      </a>
                    </p>
                  </div>
                </div>

                <div className="contact-row">
                  <span className="contact-icon">
                    <Mail />
                  </span>
                  <div>
                    <span className="contact-label">Correo</span>
                    <a
                      className="contact-value"
                      href={`mailto:${site.email}`}
                    >
                      {site.email}
                    </a>
                    <p className="contact-note">
                      Para consultas que prefieras dejar por escrito.
                    </p>
                  </div>
                </div>

                <div className="contact-row">
                  <span className="contact-icon">
                    <MapPin />
                  </span>
                  <div>
                    <span className="contact-label">Punto de atención</span>
                    <p className="contact-value contact-address">
                      {site.address}
                    </p>
                    <p className="contact-note">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver en Google Maps
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div data-reveal style={{ "--reveal-shift": "6%" } as CSSProperties}>
              <WhatsAppForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
