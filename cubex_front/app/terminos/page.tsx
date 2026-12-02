import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de uso",
  description:
    "Condiciones generales para realizar pedidos y coordinar entregas con CUBEX.",
};

export default function TerminosPage() {
  return (
    <div className="legal">
      <div className="container-x">
        <div className="legal-inner">
          <p className="eyebrow">Legal</p>
          <h1>Términos de uso</h1>
          <p className="legal-updated">Última actualización: noviembre de 2026</p>

          <p>
            Estos términos explican cómo funciona el sitio y cómo se coordinan
            los pedidos con CUBEX. Al escribirnos o realizar un pedido, aceptas
            estas condiciones.
          </p>

          <h2>1. Objeto</h2>
          <p>
            CUBEX ofrece información y coordinación de compra de alimentos,
            productos de aseo, electrodomésticos y combos para familias en Cuba.
            El sitio es informativo y no procesa pagos directamente.
          </p>

          <h2>2. Pedidos</h2>
          <p>
            Los pedidos se realizan por WhatsApp o mediante el formulario del
            sitio, que abre una conversación en WhatsApp. Una solicitud no se
            considera confirmada hasta que se acuerden disponibilidad, total y
            forma de pago.
          </p>

          <h2>3. Precios y disponibilidad</h2>
          <p>
            No publicamos precios en el sitio porque dependen de la
            disponibilidad y del contenido de cada pedido. El total se confirma
            por WhatsApp antes de pagar. La disponibilidad de los productos
            puede cambiar sin previo aviso.
          </p>

          <h2>4. Pagos</h2>
          <p>
            La forma de pago se coordina caso a caso por WhatsApp. Antes de
            confirmar el pedido te indicamos las opciones disponibles.
          </p>

          <h2>5. Entregas</h2>
          <p>
            La forma y el lugar de entrega se acuerdan al confirmar el pedido.
            Si estás fuera de Cuba, coordinamos directamente con la persona que
            recibe.
          </p>

          <h2>6. Combos</h2>
          <p>
            Los combos que aparecen en el sitio son una referencia y pueden
            ajustarse en productos y cantidades. Las imágenes son ilustrativas:
            la presentación o marca de un producto puede variar según
            disponibilidad.
          </p>

          <h2>7. Uso del sitio</h2>
          <p>
            La información del sitio es orientativa y no garantiza la
            disponibilidad de cada producto mostrado. No está permitido usar el
            sitio para fines ilícitos o para interferir con su funcionamiento.
          </p>

          <h2>8. Contacto</h2>
          <p>
            Para cualquier duda sobre estos términos, escríbenos a{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>, al teléfono{" "}
            <a href={site.phoneHref}>{site.phoneDisplay}</a> o visítanos en{" "}
            {site.address}, Cuba.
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
