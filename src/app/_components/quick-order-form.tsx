"use client";

import { useState, useId, type FormEvent } from "react";
import { formatIdr, type OfferPackage } from "@/data/landing-data";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  trackLead,
} from "@/lib/ad-tracker";
import { CheckIcon, CopyIcon, ShieldCheckIcon, WhatsAppIcon } from "./icons";

export interface OrderFormCopy {
  fieldPackage: string;
  fieldName: string;
  fieldNamePlaceholder: string;
  fieldCity: string;
  fieldCityPlaceholder: string;
  fieldPayment: string;
  paymentCod: string;
  paymentQris: string;
  orderSummaryTotal: string;
  orderSubmitCta: string;
  orderCopyCta: string;
  orderCopied: string;
  orderFeedbackReady: string;
  orderValidationError: string;
  orderPrivacyNote: string;
  savePrefix: string;
}

interface QuickOrderFormProps {
  packages: OfferPackage[];
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
  whatsappNumber: string;
  copy: OrderFormCopy;
}

export function QuickOrderForm({
  packages,
  selectedPackageId,
  onSelectPackage,
  whatsappNumber,
  copy,
}: QuickOrderFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [city, setCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "QRIS_TRANSFER">(
    "COD"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nameId = useId();
  const cityId = useId();
  const packageIdSelect = useId();

  const activePackage =
    packages.find((pkg) => pkg.id === selectedPackageId) ?? packages[0];

  if (!activePackage) {
    return null;
  }

  const savings = activePackage.regularPrice - activePackage.promoPrice;
  const paymentLabel =
    paymentMethod === "COD" ? copy.paymentCod : copy.paymentQris;

  function validate(): boolean {
    if (!customerName.trim() || !city.trim()) {
      setErrorMessage(copy.orderValidationError);
      setStatusMessage(null);
      return false;
    }
    setErrorMessage(null);
    return true;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!validate() || !activePackage) {
      return;
    }

    trackLead({
      packageId: activePackage.id,
      packageName: activePackage.name,
      value: activePackage.promoPrice,
      paymentMethod,
      city: city.trim(),
      channel: "whatsapp",
    });

    const waUrl = buildWhatsAppOrderUrl({
      phoneNumber: whatsappNumber,
      customerName,
      city,
      packageName: activePackage.name,
      priceFormatted: formatIdr(activePackage.promoPrice),
      paymentLabel,
    });

    setStatusMessage(copy.orderFeedbackReady);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopySummary(): Promise<void> {
    if (!validate() || !activePackage) {
      return;
    }

    trackLead({
      packageId: activePackage.id,
      packageName: activePackage.name,
      value: activePackage.promoPrice,
      paymentMethod,
      city: city.trim(),
      channel: "copy_summary",
    });

    const summary = buildWhatsAppOrderMessage({
      phoneNumber: whatsappNumber,
      customerName,
      city,
      packageName: activePackage.name,
      priceFormatted: formatIdr(activePackage.promoPrice),
      paymentLabel,
    });

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setStatusMessage(copy.orderCopied);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label
          htmlFor={packageIdSelect}
          className="block text-sm font-semibold text-foreground"
        >
          {copy.fieldPackage}
        </label>
        <select
          id={packageIdSelect}
          value={activePackage.id}
          onChange={(e) => onSelectPackage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-3 text-sm font-medium text-foreground"
        >
          {packages.map((pkg) => (
            <option key={pkg.id} value={pkg.id}>
              {pkg.name} — {formatIdr(pkg.promoPrice)} ({pkg.badge})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={nameId}
            className="block text-sm font-semibold text-foreground"
          >
            {copy.fieldName}
          </label>
          <input
            id={nameId}
            type="text"
            autoComplete="name"
            required
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={copy.fieldNamePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div>
          <label
            htmlFor={cityId}
            className="block text-sm font-semibold text-foreground"
          >
            {copy.fieldCity}
          </label>
          <input
            id={cityId}
            type="text"
            autoComplete="address-level2"
            required
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={copy.fieldCityPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-foreground">
          {copy.fieldPayment}
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setPaymentMethod("COD")}
            className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-colors duration-150 ${
              paymentMethod === "COD"
                ? "border-primary bg-accent text-accent-foreground"
                : "border-border bg-background text-foreground hover:bg-surface-subtle"
            }`}
          >
            <span>{copy.paymentCod}</span>
            {paymentMethod === "COD" && (
              <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setPaymentMethod("QRIS_TRANSFER")}
            className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-colors duration-150 ${
              paymentMethod === "QRIS_TRANSFER"
                ? "border-primary bg-accent text-accent-foreground"
                : "border-border bg-background text-foreground hover:bg-surface-subtle"
            }`}
          >
            <span>{copy.paymentQris}</span>
            {paymentMethod === "QRIS_TRANSFER" && (
              <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
            )}
          </button>
        </div>
      </fieldset>

      {/* Order Price Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle px-4 py-3.5">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {copy.orderSummaryTotal}
          </p>
          <p className="text-sm font-semibold text-foreground">
            {activePackage.name}
          </p>
        </div>
        <div className="text-right tabular-nums">
          <p className="text-xs text-muted-foreground line-through">
            {formatIdr(activePackage.regularPrice)}
          </p>
          <p className="text-xl font-bold text-primary">
            {formatIdr(activePackage.promoPrice)}
          </p>
          <p className="text-xs font-semibold text-cta">
            {copy.savePrefix} {formatIdr(savings)}
          </p>
        </div>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
        >
          {errorMessage}
        </p>
      )}

      {statusMessage && (
        <p
          role="status"
          className="rounded-lg border border-cta/30 bg-cta/10 px-3.5 py-2.5 text-sm font-medium text-cta"
        >
          {statusMessage}
        </p>
      )}

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-13 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-cta-foreground shadow-sm transition-[background-color,transform] duration-150 hover:bg-cta-hover active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>{copy.orderSubmitCta}</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface-subtle"
        >
          {copied ? (
            <CheckIcon className="h-4 w-4 shrink-0 text-cta" />
          ) : (
            <CopyIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          )}
          <span>{copied ? copy.orderCopied : copy.orderCopyCta}</span>
        </button>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheckIcon className="h-4 w-4 shrink-0 text-primary" />
        <span>{copy.orderPrivacyNote}</span>
      </p>
    </form>
  );
}
