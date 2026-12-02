import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo trata CUBEX los datos que compartes al comunicarte por WhatsApp, correo o el formulario del sitio.",
};

export default function PrivacidadPage() {
  return (
    <div className="legal">
      <div className="container-x">
        <div className="legal-inner">
          <p className="eyebrow">Legal</p>
          <h1>Política de privacidad</h1>
          <p className="legal-updated">Última actualización: noviembre de 2026</p>

          <p>
            En CUBEX respetamos tu privacidad. Esta política explica qué datos
            tratamos cuando te comunicas con nosotros y cómo los usamos para
            atender tu pedido.
          </p>

          <h2>1. Quiénes somos</h2>
          <p>
            CUBEX es un punto de atención dedicado a la venta y coordinación de
            alimentos, productos de aseo, electrodomésticos y combos para
            familias en Cuba. Nuestra dirección es {site.address}, Cuba.
            Puedes escribirnos a <a href={`mailto:${site.email}`}>{site.email}</a>{" "}
            o al teléfono <a href={site.phoneHref}>{site.phoneDisplay}</a>.
          </p>

          <h2>2. Qué datos tratamos</h2>
          <ul>
            <li>
              Tu nombre y datos de contacto, como el número de WhatsApp o el
              correo electrónico.
            </li>
            <li>
              El contenido de los mensajes que nos envías y la información del
              pedido que quieres coordinar.
            </li>
            <li>
              Datos necesarios para la entrega, como el nombre y la dirección de
              la persona que recibe.
            </li>
          </ul>
          <p>
            No solicitamos datos sensibles. Te pedimos que no compartas
            información que no sea necesaria para atender tu pedido.
          </p>

          <h2>3. Para qué los usamos</h2>
          <ul>
            <li>Responder tus consultas y darte información sobre productos.</li>
            <li>
              Confirmar disponibilidad, total y forma de pago de tu pedido.
            </li>
            <li>Coordinar la entrega con la persona que recibe.</li>
            <li>Dar seguimiento a la conversación y al pedido.</li>
          </ul>

          <h2>4. Base para el tratamiento</h2>
          <p>
            Tratamos tus datos con tu consentimiento al escribirnos y porque son
            necesarios para gestionar el pedido que nos solicitas.
          </p>

          <h2>5. Con quién se comparten</h2>
          <p>
            No vendemos tus datos. Para coordinar una entrega podemos compartir
            la información imprescindible con la persona que recibe el pedido,
            siempre con tu conocimiento. Cuando usas WhatsApp, el servicio es
            operado por Meta y se rige por sus propias políticas de privacidad.
          </p>

          <h2>6. Conservación</h2>
          <p>
            Conservamos la información durante el tiempo necesario para atender
            el pedido y cumplir las obligaciones que correspondan. Después la
            eliminamos o la mantenemos de forma agregada.
          </p>

          <h2>7. Tus derechos</h2>
          <p>
            Puedes solicitar acceso, corrección o eliminación de tus datos
            escribiendo a <a href={`mailto:${site.email}`}>{site.email}</a>.
            Responderemos en un plazo razonable y te indicaremos qué información
            tenemos asociada a tu conversación.
          </p>

          <h2>8. Cookies</h2>
          <p>
            Esta página no utiliza cookies de publicidad ni herramientas de
            analítica propias. El sitio puede registrar datos técnicos básicos
            necesarios para funcionar y para mantener la seguridad del servicio.
          </p>

          <h2>9. Cambios en esta política</h2>
          <p>
            Podemos actualizar esta política para reflejar cambios en nuestra
            operación. La versión vigente estará siempre publicada en esta
            página, con la fecha de actualización.
          </p>

          <Link href="/" className="legal-back">
            <ArrowLeft />
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
