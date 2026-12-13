"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useId, useLayoutEffect, useRef } from "react";
import { pageUrl, type Locale } from "@/lib/locale";
import type { Service } from "@/lib/services";
import { ServiceDetails } from "./service-details";

type DetailDialogProps = {
  locale: Locale;
  service: Service | null;
  onDismiss: () => void;
};

const copy = {
  en: { close: "Close", order: "Sign up to order" },
  ka: { close: "დახურვა", order: "რეგისტრაცია შეკვეთისთვის" },
};

export function DetailDialog({
  locale,
  service,
  onDismiss,
}: DetailDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const t = copy[locale];

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!service || !element) return;
    element.showModal();
    return () => element.close();
  }, [service]);

  return (
    <dialog
      ref={dialog}
      closedby="any"
      className="service-dialog"
      aria-labelledby={service ? titleId : undefined}
      onCancel={onDismiss}
      onClose={(event) => {
        // A queued close event can arrive after the next preview is already open.
        if (!event.currentTarget.open) onDismiss();
      }}
    >
      <button
        type="button"
        aria-label={t.close}
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white shadow-sm hover:bg-slate-100"
        onClick={onDismiss}
      >
        <X size={21} />
      </button>
      {service && (
        <ServiceDetails titleId={titleId} service={service} locale={locale}>
          <Link
            href={pageUrl(locale, "signup")}
            className="primary-button mt-6 flex w-full text-center"
            onClick={onDismiss}
          >
            {t.order}
          </Link>
        </ServiceDetails>
      )}
    </dialog>
  );
}
