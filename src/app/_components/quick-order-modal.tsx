"use client";

import { useEffect } from "react";
import type { OfferPackage } from "@/data/landing-data";
import { XMarkIcon } from "./icons";
import { QuickOrderForm, type OrderFormCopy } from "./quick-order-form";

interface QuickOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  closeLabel: string;
  packages: OfferPackage[];
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
  whatsappNumber: string;
  copy: OrderFormCopy;
}

export function QuickOrderModal({
  isOpen,
  onClose,
  title,
  subtitle,
  closeLabel,
  packages,
  selectedPackageId,
  onSelectPackage,
  whatsappNumber,
  copy,
}: QuickOrderModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-order-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-card p-5 shadow-xl sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2
              id="quick-order-modal-title"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          <QuickOrderForm
            packages={packages}
            selectedPackageId={selectedPackageId}
            onSelectPackage={onSelectPackage}
            whatsappNumber={whatsappNumber}
            copy={copy}
          />
        </div>
      </div>
    </div>
  );
}
