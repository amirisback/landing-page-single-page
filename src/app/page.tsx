import { landingOfferData } from "@/data/landing-data";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd, seoConfig } from "@/lib/seo";
import {
  LandingPageClient,
  type LandingCopy,
} from "./_components/landing-page-client";

export default async function Home() {
  const { locale, dict } = await getCurrentDictionary();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const currentYear = String(new Date().getFullYear());

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: landingOfferData.brand.name,
    description: dict.metadata.description,
    sku: landingOfferData.brand.sku,
    image: `${seoConfig.siteUrl}/images/kopitetes-hero.webp`,
    brand: {
      "@type": "Brand",
      name: landingOfferData.brand.name,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "3840",
    },
    offers: {
      "@type": "Offer",
      url: seoConfig.siteUrl,
      priceCurrency: "IDR",
      price: String(landingOfferData.promo.promoPrice),
      availability: "https://schema.org/InStock",
    },
  };

  const copy: LandingCopy = {
    ...dict.landing,
    closeLabel: dict.common.close,
    footerCopyright: dict.footer.copyright.replace("{year}", currentYear),
    footerMadeWith: dict.footer.madeWith,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
      <LandingPageClient data={landingOfferData} copy={copy} />
    </>
  );
}
