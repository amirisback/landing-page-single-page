export type CtaPlacement =
  | "header"
  | "hero"
  | "mid_page"
  | "package_card"
  | "sticky_mobile"
  | "footer_order";

export interface CtaClickPayload {
  placement: CtaPlacement;
  label: string;
  packageId?: string;
  value?: number;
}

export interface LeadPayload {
  packageId: string;
  packageName: string;
  value: number;
  paymentMethod: "COD" | "QRIS_TRANSFER";
  city: string;
  channel: "whatsapp" | "copy_summary";
}

export interface TrackedAdEvent {
  type: "cta_click" | "lead";
  timestamp: string;
  payload: CtaClickPayload | LeadPayload;
  dispatchedTo: Array<"meta_pixel" | "google_ads" | "local_queue">;
}

type MetaPixelFn = (
  command: "track" | "trackCustom",
  eventName: string,
  params?: Record<string, string | number | boolean>
) => void;

type GoogleTagFn = (
  command: "event",
  eventName: string,
  params?: Record<string, string | number | boolean>
) => void;

interface AdTrackerWindow extends Window {
  fbq?: MetaPixelFn;
  gtag?: GoogleTagFn;
  dataLayer?: Array<Record<string, unknown>>;
}

const sessionEventQueue: TrackedAdEvent[] = [];

function getTrackerWindow(): AdTrackerWindow | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window as AdTrackerWindow;
}

/**
 * Tracks CTA click interactions for Meta Pixel (InitiateCheckout) & Google Ads (cta_click).
 */
export function trackCtaClick(payload: CtaClickPayload): TrackedAdEvent {
  const win = getTrackerWindow();
  const dispatchedTo: TrackedAdEvent["dispatchedTo"] = ["local_queue"];

  if (win?.fbq) {
    win.fbq("track", "InitiateCheckout", {
      content_name: payload.label,
      content_category: payload.placement,
      currency: "IDR",
      value: payload.value ?? 249000,
    });
    dispatchedTo.push("meta_pixel");
  }

  if (win?.gtag) {
    win.gtag("event", "cta_click", {
      event_category: "conversion",
      event_label: payload.placement,
      currency: "IDR",
      value: payload.value ?? 249000,
    });
    dispatchedTo.push("google_ads");
  }

  if (win?.dataLayer) {
    win.dataLayer.push({
      event: "kopitetes_cta_click",
      placement: payload.placement,
      label: payload.label,
      packageId: payload.packageId ?? "solo",
      value: payload.value ?? 249000,
    });
  }

  const record: TrackedAdEvent = {
    type: "cta_click",
    timestamp: new Date().toISOString(),
    payload,
    dispatchedTo,
  };

  sessionEventQueue.push(record);
  return record;
}

/**
 * Tracks confirmed order / WhatsApp lead submissions for Meta Pixel (Lead) & Google Ads (generate_lead).
 */
export function trackLead(payload: LeadPayload): TrackedAdEvent {
  const win = getTrackerWindow();
  const dispatchedTo: TrackedAdEvent["dispatchedTo"] = ["local_queue"];

  if (win?.fbq) {
    win.fbq("track", "Lead", {
      content_name: payload.packageName,
      content_ids: payload.packageId,
      currency: "IDR",
      value: payload.value,
    });
    dispatchedTo.push("meta_pixel");
  }

  if (win?.gtag) {
    win.gtag("event", "generate_lead", {
      currency: "IDR",
      value: payload.value,
      item_id: payload.packageId,
      item_name: payload.packageName,
      payment_method: payload.paymentMethod,
    });
    dispatchedTo.push("google_ads");
  }

  if (win?.dataLayer) {
    win.dataLayer.push({
      event: "kopitetes_lead",
      packageId: payload.packageId,
      packageName: payload.packageName,
      value: payload.value,
      paymentMethod: payload.paymentMethod,
      channel: payload.channel,
    });
  }

  const record: TrackedAdEvent = {
    type: "lead",
    timestamp: new Date().toISOString(),
    payload,
    dispatchedTo,
  };

  sessionEventQueue.push(record);
  return record;
}

export function getTrackedEvents(): ReadonlyArray<TrackedAdEvent> {
  return sessionEventQueue;
}

export function clearTrackedEvents(): void {
  sessionEventQueue.length = 0;
}

export interface WhatsAppOrderParams {
  phoneNumber: string;
  customerName: string;
  city: string;
  packageName: string;
  priceFormatted: string;
  paymentLabel: string;
}

export function buildWhatsAppOrderMessage(params: WhatsAppOrderParams): string {
  return [
    "Halo KopiTetes Pro, saya ingin klaim Promo Flash Sale 45%:",
    `• Paket: ${params.packageName} (${params.priceFormatted})`,
    `• Nama: ${params.customerName.trim()}`,
    `• Kota/Kecamatan: ${params.city.trim()}`,
    `• Pembayaran: ${params.paymentLabel}`,
    "Mohon info konfirmasi pengiriman & garansi resmi. Terima kasih!",
  ].join("\n");
}

export function buildWhatsAppOrderUrl(params: WhatsAppOrderParams): string {
  const cleanPhone = params.phoneNumber.replace(/\D/g, "");
  const text = encodeURIComponent(buildWhatsAppOrderMessage(params));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}
