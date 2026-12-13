import { Clock3 } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/locale";
import {
  categories,
  deliveryTime,
  servicePrice,
  type Service,
} from "@/lib/services";

type ServiceDetailsProps = {
  locale: Locale;
  service: Service;
  titleId: string;
  children?: ReactNode;
};

export function ServiceDetails({
  locale,
  service,
  titleId,
  children,
}: ServiceDetailsProps) {
  return (
    <>
      <Image
        src={`/images/services/${service.id}.webp`}
        width={508}
        height={337}
        alt=""
        unoptimized
        className="aspect-video w-full object-cover"
      />
      <div className="p-6 sm:p-8">
        <p className="mb-2 text-sm font-medium text-muted">
          {categories[service.category][locale]} · {service.freelancer[locale]}
        </p>
        <h2 id={titleId} className="text-2xl font-bold wrap-anywhere">
          {service.title[locale]}
        </h2>
        <p className="mt-3 leading-relaxed whitespace-pre-line wrap-anywhere text-muted">
          {service.description[locale]}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <strong className="text-xl font-bold">
            {servicePrice(locale, service.price)}
          </strong>
          <span className="flex items-center gap-1.5 text-[0.95rem] font-medium">
            <Clock3 size={17} />
            {deliveryTime(locale, service.days)}
          </span>
        </div>
        {children}
      </div>
    </>
  );
}
