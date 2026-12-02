"use client";

import Image from "next/image";
import { useState } from "react";
import { audience, site, whatsappUrl } from "@/lib/site";
import { ArrowUpRight, Check, Phone, WhatsApp } from "@/components/icons";

type TabId = "exterior" | "cuba";

const tabs: { id: TabId; label: string; short: string }[] = [
  { id: "exterior", label: "Estoy en el exterior", short: "Exterior" },
  { id: "cuba", label: "Estoy en Cuba", short: "Cuba" },
];

export default function AudienceTabs() {
  const [active, setActive] = useState<TabId>("exterior");
  const content = audience[active];

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: TabId = active === "exterior" ? "cuba" : "exterior";
    setActive(next);
    document.getElementById(`audience-tab-${next}`)?.focus();
  };

  return (
    <div className="audience-panel">
      <div className="audience-content">
        <div className="audience-tabs" role="tablist" aria-label="Elige tu situación">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`audience-tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls="audience-panel"
              tabIndex={active === tab.id ? 0 : -1}
              className="audience-tab"
              onClick={() => setActive(tab.id)}
              onKeyDown={onKeyDown}
            >
              <span className="audience-tab-full">{tab.label}</span>
              <span className="audience-tab-short">{tab.short}</span>
            </button>
          ))}
        </div>

        <div
          key={active}
          id="audience-panel"
          role="tabpanel"
          aria-labelledby={`audience-tab-${active}`}
          className="audience-copy"
        >
          <p className="audience-eyebrow">{content.eyebrow}</p>
          <h3>{content.title}</h3>
          <p className="audience-description">{content.description}</p>

          <ul className="audience-list">
            {content.bullets.map((bullet) => (
              <li key={bullet}>
                <span className="audience-check">
                  <Check />
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          <div className="audience-actions">
            <a
              className="btn btn-gold"
              href={whatsappUrl(content.message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp />
              {content.cta}
              <ArrowUpRight />
            </a>
            <a className="audience-phone" href={site.phoneHref}>
              <Phone />
              {site.phoneDisplay}
            </a>
          </div>

          {active === "cuba" ? (
            <p className="audience-address">{site.address}</p>
          ) : (
            <p className="audience-address">
              Desde el exterior, marca {site.phoneInternational}.
            </p>
          )}
        </div>
      </div>

      <div className="audience-media">
        <Image
          src={audience.exterior.image}
          alt={audience.exterior.alt}
          fill
          sizes="(max-width: 900px) 100vw, 42vw"
          className={`audience-img ${active === "exterior" ? "is-active" : ""}`}
        />
        <Image
          src={audience.cuba.image}
          alt={audience.cuba.alt}
          fill
          sizes="(max-width: 900px) 100vw, 42vw"
          className={`audience-img ${active === "cuba" ? "is-active" : ""}`}
        />
        <span className="audience-media-tag" aria-hidden="true">
          {active === "exterior" ? "Desde el exterior" : "Desde Cuba"}
        </span>
      </div>
    </div>
  );
}
