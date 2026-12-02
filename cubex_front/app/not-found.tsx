import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, WhatsApp } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-inner">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>Esta caja se perdió en el camino.</h1>
        <p>
          La página que buscas no existe o cambió de lugar. Vuelve al inicio o
          escríbenos y te ayudamos a encontrar lo que necesitas.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="btn btn-gold">
            Volver al inicio
            <ArrowRight />
          </Link>
          <a
            href={whatsappUrl("Hola, necesito ayuda con un pedido de CUBEX.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <WhatsApp />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
