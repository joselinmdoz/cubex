"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ExternalAction from "@/components/ExternalAction";
import { navItems, site, whatsappUrl } from "@/lib/site";
import { externalLinks } from "@/lib/external-links";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  User,
  WhatsApp,
} from "@/components/icons";

const manageMenuBreakpoint = "(min-width: 1081px)";

function jumpTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  if (document.documentElement.dataset.smoothScroll === "on") {
    window.dispatchEvent(
      new CustomEvent("cubex:scrollto", { detail: `#${id}` })
    );
    return;
  }

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  target.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
    block: "start",
  });
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia(manageMenuBreakpoint);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const onNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname !== "/") return;
    const id = href.split("#")[1];
    if (!id) return;
    event.preventDefault();
    setOpen(false);
    jumpTo(id);
  };

  const onMobileNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const id = href.split("#")[1];
    if (!id) return;
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => jumpTo(id), 160);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-x">
          <div className="header-inner">
            <Link
              href="/"
              className="brand"
              aria-label="CUBEX, ir al inicio"
              onClick={() => setOpen(false)}
            >
              <Image
                src="/images/cubex-mark.png"
                alt=""
                width={40}
                height={43}
                className="brand-mark"
                priority
              />
              <span className="brand-word">CUBEX</span>
            </Link>

            <nav className="header-nav" aria-label="Navegación principal">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="header-link"
                  onClick={(event) => onNavClick(event, item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="header-actions">
              <ExternalAction
                href={externalLinks.login}
                className="header-login"
                ariaLabel="Iniciar sesión"
              >
                <User />
                <span>Iniciar sesión</span>
              </ExternalAction>

              <ExternalAction
                href={externalLinks.store}
                className="header-store"
                ariaLabel="Ir a la tienda"
              >
                <ShoppingBag />
                <span>Tienda</span>
              </ExternalAction>

              <a
                href={whatsappUrl(
                  "Hola, quiero hacer un pedido para mi familia en Cuba."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="header-cta"
              >
                <WhatsApp className="header-cta-icon" />
                <span>Pedir por WhatsApp</span>
                <ArrowUpRight className="header-cta-arrow" />
              </a>

              <a
                href={whatsappUrl(
                  "Hola, quiero hacer un pedido para mi familia en Cuba."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="header-wa-mobile"
                aria-label="Pedir por WhatsApp"
              >
                <WhatsApp />
              </a>

              <button
                type="button"
                className={`burger ${open ? "is-open" : ""}`}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((value) => !value)}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="container-x">
          <nav className="mobile-nav" aria-label="Navegación móvil">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={(event) => onMobileNavClick(event, item.href)}
              >
                <span className="mobile-nav-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.label}</span>
                <ArrowUpRight className="mobile-nav-arrow" />
              </Link>
            ))}
          </nav>

          <div className="mobile-actions">
            <ExternalAction
              href={externalLinks.login}
              className="mobile-action mobile-action-login"
              ariaLabel="Iniciar sesión"
            >
              <User />
              <span>Iniciar sesión</span>
            </ExternalAction>

            <ExternalAction
              href={externalLinks.store}
              className="mobile-action mobile-action-store"
              ariaLabel="Ir a la tienda"
            >
              <ShoppingBag />
              <span>Tienda</span>
            </ExternalAction>
          </div>

          <div className="mobile-contact">
            <p className="mobile-contact-label">Hablemos directamente</p>
            <a className="mobile-contact-phone" href={site.phoneHref}>
              <Phone />
              {site.phoneDisplay}
            </a>
            <a className="mobile-contact-line" href={`mailto:${site.email}`}>
              <Mail />
              {site.email}
            </a>
            <p className="mobile-contact-line">
              <MapPin />
              {site.address}
            </p>
            <a
              className="btn btn-gold mobile-contact-cta"
              href={whatsappUrl(
                "Hola, quiero hacer un pedido para mi familia en Cuba."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp />
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
