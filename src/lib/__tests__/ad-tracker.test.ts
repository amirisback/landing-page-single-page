import { describe, it, expect, beforeEach } from "vitest";
import {
  trackCtaClick,
  trackLead,
  getTrackedEvents,
  clearTrackedEvents,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from "../ad-tracker";

describe("Ad Conversion Tracker & WhatsApp Order Builder", () => {
  beforeEach(() => {
    clearTrackedEvents();
  });

  it("should record CTA click events into the local tracking queue", () => {
    const event = trackCtaClick({
      placement: "hero",
      label: "Pesan Sekarang — Rp 249.000",
      packageId: "solo",
      value: 249000,
    });

    expect(event.type).toBe("cta_click");
    expect(event.dispatchedTo).toContain("local_queue");
    expect(getTrackedEvents().length).toBe(1);
  });

  it("should record lead events with package value and payment method", () => {
    const event = trackLead({
      packageId: "duo",
      packageName: "Paket Hemat Duo",
      value: 449000,
      paymentMethod: "COD",
      city: "Bandung",
      channel: "whatsapp",
    });

    expect(event.type).toBe("lead");
    expect(event.payload).toMatchObject({
      packageId: "duo",
      value: 449000,
      paymentMethod: "COD",
    });
    expect(getTrackedEvents().length).toBe(1);
  });

  it("should build properly encoded pre-filled WhatsApp checkout URL", () => {
    const message = buildWhatsAppOrderMessage({
      phoneNumber: "6281290004510",
      customerName: "Budi Santoso",
      city: "Bandung",
      packageName: "Paket Hemat Duo",
      priceFormatted: "Rp 449.000",
      paymentLabel: "COD (Bayar di Tempat)",
    });

    expect(message).toContain("Budi Santoso");
    expect(message).toContain("Paket Hemat Duo");
    expect(message).toContain("Rp 449.000");

    const url = buildWhatsAppOrderUrl({
      phoneNumber: "+62 812-9000-4510",
      customerName: "Budi Santoso",
      city: "Bandung",
      packageName: "Paket Hemat Duo",
      priceFormatted: "Rp 449.000",
      paymentLabel: "COD (Bayar di Tempat)",
    });

    expect(url.startsWith("https://wa.me/6281290004510?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Bandung");
  });
});
