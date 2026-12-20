"use client";

import type { ReactNode } from "react";
import { trackCtaClick, type CtaPlacement } from "@/lib/ad-tracker";

interface CtaButtonProps {
  label: string;
  placement: CtaPlacement;
  packageId?: string;
  value?: number;
  variant?: "cta" | "primary";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  icon?: ReactNode;
  onAction: () => void;
}

export function CtaButton({
  label,
  placement,
  packageId,
  value,
  variant = "cta",
  size = "lg",
  fullWidth = false,
  icon,
  onAction,
}: CtaButtonProps) {
  const variantClasses =
    variant === "cta"
      ? "bg-cta text-cta-foreground hover:bg-cta-hover shadow-sm"
      : "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm";

  const sizeClasses =
    size === "sm"
      ? "min-h-10 px-4 py-2 text-sm"
      : size === "md"
        ? "min-h-11 px-5 py-2.5 text-sm sm:text-base"
        : "min-h-13 px-6 py-3.5 text-base";

  function handleClick(): void {
    trackCtaClick({
      placement,
      label,
      packageId,
      value,
    });
    onAction();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] ${variantClasses} ${sizeClasses} ${fullWidth ? "w-full" : ""}`}
    >
      <span>{label}</span>
      {icon}
    </button>
  );
}
