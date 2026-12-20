import offerJson from "./offer.json";

export interface BrandConfig {
  name: string;
  tagline: string;
  whatsappNumber: string;
  sku: string;
}

export interface PromoConfig {
  discountPercent: number;
  regularPrice: number;
  promoPrice: number;
  dailyQuotaTotal: number;
  dailyQuotaRemaining: number;
  countdownSeconds: number;
}

export interface ComparisonItem {
  id: string;
  problem: string;
  solution: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  detail: string;
}

export interface ProofStat {
  value: string;
  label: string;
}

export interface OfferPackage {
  id: string;
  name: string;
  subtitle: string;
  regularPrice: number;
  promoPrice: number;
  badge: string;
  popular: boolean;
  items: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  packageBought: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LandingOfferData {
  brand: BrandConfig;
  promo: PromoConfig;
  comparisons: ComparisonItem[];
  specs: ProductSpec[];
  boxItems: string[];
  stats: ProofStat[];
  packages: OfferPackage[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}

export const landingOfferData: LandingOfferData = offerJson;

export function formatIdr(amount: number): string {
  const formatted = new Intl.NumberFormat("id-ID").format(amount);
  return `Rp ${formatted}`;
}
