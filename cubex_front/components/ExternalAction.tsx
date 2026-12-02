import type { ReactNode } from "react";

type ExternalActionProps = {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  newTab?: boolean;
};

export default function ExternalAction({
  href,
  className,
  children,
  ariaLabel,
  newTab = false,
}: ExternalActionProps) {
  const url = href.trim();

  if (url) {
    return (
      <a
        href={url}
        className={className}
        aria-label={ariaLabel}
        {...(newTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : undefined)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-disabled="true"
      data-external-pending="true"
      title="Disponible próximamente"
    >
      {children}
    </button>
  );
}
