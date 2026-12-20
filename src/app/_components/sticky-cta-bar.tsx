"use client";

import { formatIdr } from "@/data/landing-data";
import { CtaButton } from "./cta-button";
import { ArrowRightIcon } from "./icons";

interface StickyCtaBarProps {
  label: string;
  ctaLabel: string;
  promoPrice: number;
  regularPrice: number;
  onOrderClick: () => void;
}

export function StickyCtaBar({
  label,
  ctaLabel,
  promoPrice,
  regularPrice,
  onOrderClick,
}: StickyCtaBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0 tabular-nums">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              {formatIdr(promoPrice)}
            </span>
            <span className="text-xs text-muted-foreground line-through">
              {formatIdr(regularPrice)}
            </span>
          </div>
        </div>

        <CtaButton
          label={ctaLabel}
          placement="sticky_mobile"
          packageId="solo"
          value={promoPrice}
          size="md"
          icon={<ArrowRightIcon className="h-4 w-4 shrink-0" />}
          onAction={onOrderClick}
        />
      </div>
    </div>
  );
}
