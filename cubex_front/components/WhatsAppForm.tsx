"use client";

import { useState } from "react";
import { formOptions, whatsappUrl } from "@/lib/site";
import { ArrowUpRight, WhatsApp } from "@/components/icons";

export default function WhatsAppForm() {
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const nombre = String(data.get("nombre") ?? "").trim();
    const contacto = String(data.get("contacto") ?? "").trim();
    const lugar = String(data.get("lugar") ?? "").trim();
    const interes = String(data.get("interes") ?? "").trim();
    const mensaje = String(data.get("mensaje") ?? "").trim();

    const text = [
      `Hola, soy ${nombre}.`,
      `Escribo desde: ${lugar}.`,
      `Me interesa: ${interes}.`,
      "",
      mensaje || "Quisiera más información, por favor.",
      "",
      `Mi contacto: ${contacto}.`,
    ].join("\n");

    const url = whatsappUrl(text);
    setSentUrl(url);

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-heading">
        <h3>Escríbenos</h3>
        <p>Te llevamos a WhatsApp con el mensaje listo.</p>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="nombre">Tu nombre</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            placeholder="Nombre y apellido"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="contacto">WhatsApp o teléfono</label>
          <input
            id="contacto"
            name="contacto"
            type="tel"
            autoComplete="tel"
            placeholder="Con código de país si estás fuera"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="lugar">¿Desde dónde escribes?</label>
          <div className="select-wrap">
            <select id="lugar" name="lugar" defaultValue="" required>
              <option value="" disabled>
                Selecciona una opción
              </option>
              {formOptions.places.map((place) => (
                <option key={place} value={place}>
                  {place}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="interes">¿Qué te interesa?</label>
          <div className="select-wrap">
            <select id="interes" name="interes" defaultValue="" required>
              <option value="" disabled>
                Selecciona una opción
              </option>
              {formOptions.interests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field field-full">
          <label htmlFor="mensaje">Cuéntanos un poco más (opcional)</label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={4}
            placeholder="¿Qué necesita tu familia? ¿Hay alguna fecha importante?"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-gold form-submit">
        <WhatsApp />
        Abrir WhatsApp con mi mensaje
        <ArrowUpRight />
      </button>

      <p className="form-note">
        No guardamos tus datos en esta página. El mensaje se envía desde tu
        propio WhatsApp. Al continuar aceptas nuestra{" "}
        <a href="/privacidad">política de privacidad</a>.
      </p>

      {sentUrl ? (
        <p className="form-status" role="status">
          Abrimos WhatsApp con tu mensaje. Si no se abrió,{" "}
          <a href={sentUrl} target="_blank" rel="noopener noreferrer">
            toca aquí
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
