import { whatsappUrl } from "@/lib/site";
import { WhatsApp } from "@/components/icons";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl(
        "Hola, quiero hacer un pedido para mi familia en Cuba."
      )}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label="Pedir por WhatsApp"
    >
      <WhatsApp />
      <span className="wa-fab-label">Pedir por WhatsApp</span>
    </a>
  );
}
