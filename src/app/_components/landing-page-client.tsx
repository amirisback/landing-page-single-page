"use client";

import { useState } from "react";
import Image from "next/image";
import { formatIdr, type LandingOfferData } from "@/data/landing-data";
import { CountdownTimer } from "./countdown-timer";
import { CtaButton } from "./cta-button";
import { FaqAccordion } from "./faq-accordion";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CheckIcon,
  CoffeeDropLogo,
  PackageIcon,
  ShieldCheckIcon,
  StarIcon,
  TruckIcon,
  XMarkIcon,
} from "./icons";
import { QuickOrderForm, type OrderFormCopy } from "./quick-order-form";
import { QuickOrderModal } from "./quick-order-modal";
import { SectionWrapper } from "./section-wrapper";
import { StickyCtaBar } from "./sticky-cta-bar";

export interface LandingCopy extends OrderFormCopy {
  announcement: string;
  headerCta: string;
  heroTag: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  heroPriceNote: string;
  heroTrustGuarantee: string;
  heroTrustCod: string;
  heroTrustShipping: string;
  problemHeading: string;
  problemSubheading: string;
  problemColTitle: string;
  solutionColTitle: string;
  specsHeading: string;
  specsSubheading: string;
  bundleHeading: string;
  bundleSubheading: string;
  guaranteeTitle: string;
  guaranteeDesc: string;
  proofHeading: string;
  proofSubheading: string;
  verifiedBuyer: string;
  offerHeading: string;
  offerSubheading: string;
  countdownLabel: string;
  countdownHours: string;
  countdownMinutes: string;
  countdownSeconds: string;
  quotaLabel: string;
  selectPackageCta: string;
  popularBadge: string;
  faqHeading: string;
  faqSubheading: string;
  orderHeading: string;
  orderSubheading: string;
  modalTitle: string;
  modalSubtitle: string;
  stickyLabel: string;
  stickyCta: string;
  footerNote: string;
  closeLabel: string;
  footerCopyright: string;
  footerMadeWith: string;
}

interface LandingPageClientProps {
  data: LandingOfferData;
  copy: LandingCopy;
}

export function LandingPageClient({ data, copy }: LandingPageClientProps) {
  const defaultPackageId =
    data.packages.find((pkg) => pkg.popular)?.id ??
    data.packages[0]?.id ??
    "solo";
  const [selectedPackageId, setSelectedPackageId] =
    useState<string>(defaultPackageId);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const orderFormCopy: OrderFormCopy = {
    fieldPackage: copy.fieldPackage,
    fieldName: copy.fieldName,
    fieldNamePlaceholder: copy.fieldNamePlaceholder,
    fieldCity: copy.fieldCity,
    fieldCityPlaceholder: copy.fieldCityPlaceholder,
    fieldPayment: copy.fieldPayment,
    paymentCod: copy.paymentCod,
    paymentQris: copy.paymentQris,
    orderSummaryTotal: copy.orderSummaryTotal,
    orderSubmitCta: copy.orderSubmitCta,
    orderCopyCta: copy.orderCopyCta,
    orderCopied: copy.orderCopied,
    orderFeedbackReady: copy.orderFeedbackReady,
    orderValidationError: copy.orderValidationError,
    orderPrivacyNote: copy.orderPrivacyNote,
    savePrefix: copy.savePrefix,
  };

  function openCheckoutModal(packageId?: string): void {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    setIsModalOpen(true);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Top Promo Announcement Bar */}
      <div className="bg-foreground px-4 py-2 text-center text-xs font-medium text-background sm:text-sm">
        <p className="mx-auto max-w-5xl">{copy.announcement}</p>
      </div>

      {/* Ultra-Minimal Header: Brand Logo + 1 Primary CTA Only */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <CoffeeDropLogo className="h-8 w-8 shrink-0 text-primary" />
            <span className="text-base font-bold tracking-tight text-foreground sm:text-lg">
              {data.brand.name}
            </span>
          </div>

          <CtaButton
            label={copy.headerCta}
            placement="header"
            packageId="solo"
            value={data.promo.promoPrice}
            size="sm"
            onAction={() => openCheckoutModal("solo")}
          />
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-x-clip border-b border-border bg-background py-10 sm:py-16 lg:py-20"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground sm:text-sm">
                <span>{copy.heroTag}</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                {copy.heroHeadline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {copy.heroSubheadline}
              </p>

              {/* Price Anchor */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3 tabular-nums">
                <span className="text-3xl font-extrabold text-primary sm:text-4xl">
                  {formatIdr(data.promo.promoPrice)}
                </span>
                <span className="text-lg font-medium text-muted-foreground line-through">
                  {formatIdr(data.promo.regularPrice)}
                </span>
                <span className="rounded-md bg-cta/12 px-2 py-0.5 text-xs font-bold text-cta sm:text-sm">
                  -{data.promo.discountPercent}%
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                {copy.heroPriceNote}
              </p>

              {/* Single Primary CTA */}
              <div className="mt-6 flex flex-col items-stretch sm:flex-row sm:items-center">
                <CtaButton
                  label={copy.heroCta}
                  placement="hero"
                  packageId="solo"
                  value={data.promo.promoPrice}
                  size="lg"
                  icon={<ArrowRightIcon className="h-5 w-5 shrink-0" />}
                  onAction={() => openCheckoutModal("solo")}
                />
              </div>

              {/* Concise Trust Indicators */}
              <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm font-medium text-foreground sm:grid-cols-3">
                <li className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-4 w-4 shrink-0 text-primary" />
                  <span>{copy.heroTrustGuarantee}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 shrink-0 text-cta" />
                  <span>{copy.heroTrustCod}</span>
                </li>
                <li className="flex items-center gap-2">
                  <TruckIcon className="h-4 w-4 shrink-0 text-primary" />
                  <span>{copy.heroTrustShipping}</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-border bg-surface-subtle shadow-lg">
                <Image
                  src="/images/kopitetes-hero.webp"
                  alt={`${data.brand.name} — ${data.brand.tagline}`}
                  width={1000}
                  height={1000}
                  preload
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Key Proof Stats Strip */}
          <div className="mx-auto mt-12 max-w-5xl px-4 sm:mt-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs sm:grid-cols-4 sm:gap-6 sm:p-6">
              {data.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-extrabold tracking-tight text-primary tabular-nums sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem vs Solution */}
        <SectionWrapper
          id="problem-solution"
          surface="subtle"
          ariaLabelledBy="problem-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="problem-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              {copy.problemHeading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {copy.problemSubheading}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
            <div className="grid grid-cols-1 border-b border-border bg-surface-subtle/60 text-sm font-bold sm:grid-cols-2">
              <div className="flex items-center gap-2 px-5 py-3.5 text-destructive sm:border-r sm:border-border sm:px-6">
                <XMarkIcon className="h-4 w-4 shrink-0" />
                <span>{copy.problemColTitle}</span>
              </div>
              <div className="hidden items-center gap-2 px-5 py-3.5 text-cta sm:flex sm:px-6">
                <CheckIcon className="h-4 w-4 shrink-0" />
                <span>{copy.solutionColTitle}</span>
              </div>
            </div>

            <div className="divide-y divide-border">
              {data.comparisons.map((item) => (
                <div key={item.id} className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="flex items-start gap-3 px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:border-r sm:border-border sm:px-6 sm:py-5">
                    <XMarkIcon className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                    <span>{item.problem}</span>
                  </div>
                  <div className="flex items-start gap-3 bg-cta/5 px-5 py-4 text-sm font-medium leading-relaxed text-foreground sm:bg-transparent sm:px-6 sm:py-5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cta" />
                    <span>{item.solution}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* Specs & Product Anatomy */}
        <SectionWrapper
          id="specs"
          surface="default"
          ariaLabelledBy="specs-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="specs-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              {copy.specsHeading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {copy.specsSubheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-subtle shadow-xs lg:col-span-6">
              <Image
                src="/images/kopitetes-anatomy.webp"
                alt={`Anatomi komponen ${data.brand.name}`}
                width={1000}
                height={750}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              {data.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-border bg-card p-5 shadow-xs"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-foreground">
                    {spec.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* What's Inside the Box & Guarantee */}
        <SectionWrapper
          id="bundle"
          surface="subtle"
          ariaLabelledBy="bundle-heading"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h2
                id="bundle-heading"
                className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                {copy.bundleHeading}
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                {copy.bundleSubheading}
              </p>

              <ul className="mt-6 space-y-3">
                {data.boxItems.map((boxItem) => (
                  <li
                    key={boxItem}
                    className="flex items-start gap-3 text-sm font-medium text-foreground sm:text-base"
                  >
                    <PackageIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{boxItem}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-primary/30 bg-accent/70 p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheckIcon className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {copy.guaranteeTitle}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {copy.guaranteeDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs lg:col-span-6">
              <Image
                src="/images/kopitetes-bundle.webp"
                alt={`Isi kotak peluncuran ${data.brand.name}`}
                width={1000}
                height={750}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </SectionWrapper>

        {/* Social Proof / Testimonials */}
        <SectionWrapper
          id="testimonials"
          surface="default"
          ariaLabelledBy="proof-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="proof-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              {copy.proofHeading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {copy.proofSubheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {data.testimonials.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-primary"
                    aria-label={`${review.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <StarIcon key={idx} className="h-4 w-4" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {review.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {review.city} • {review.packageBought}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cta/10 px-2.5 py-1 text-xs font-semibold text-cta">
                      <BadgeCheckIcon className="h-3.5 w-3.5" />
                      <span>{copy.verifiedBuyer}</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionWrapper>

        {/* Urgency Promo + Countdown + Packages */}
        <SectionWrapper
          id="offer"
          surface="subtle"
          ariaLabelledBy="offer-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="offer-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              {copy.offerHeading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {copy.offerSubheading}
            </p>
          </div>

          <div className="mt-8">
            <CountdownTimer
              initialSeconds={data.promo.countdownSeconds}
              label={copy.countdownLabel}
              hoursLabel={copy.countdownHours}
              minutesLabel={copy.countdownMinutes}
              secondsLabel={copy.countdownSeconds}
              quotaLabel={copy.quotaLabel}
              quotaTotal={data.promo.dailyQuotaTotal}
              quotaRemaining={data.promo.dailyQuotaRemaining}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {data.packages.map((pkg) => {
              const savings = pkg.regularPrice - pkg.promoPrice;
              return (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs ${
                    pkg.popular
                      ? "border-2 border-primary ring-2 ring-primary/15"
                      : "border-border"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          pkg.popular
                            ? "bg-primary text-primary-foreground"
                            : "bg-accent text-accent-foreground"
                        }`}
                      >
                        {pkg.popular ? copy.popularBadge : pkg.badge}
                      </span>
                      <span className="text-xs font-semibold text-cta tabular-nums">
                        {copy.savePrefix} {formatIdr(savings)}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold text-foreground">
                      {pkg.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pkg.subtitle}
                    </p>

                    <div className="mt-4 tabular-nums">
                      <p className="text-sm text-muted-foreground line-through">
                        {formatIdr(pkg.regularPrice)}
                      </p>
                      <p className="text-3xl font-extrabold text-primary">
                        {formatIdr(pkg.promoPrice)}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm text-foreground">
                      {pkg.items.map((pkgItem) => (
                        <li key={pkgItem} className="flex items-start gap-2.5">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cta" />
                          <span>{pkgItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <CtaButton
                      label={copy.selectPackageCta}
                      placement="package_card"
                      packageId={pkg.id}
                      value={pkg.promoPrice}
                      variant={pkg.popular ? "cta" : "primary"}
                      size="md"
                      fullWidth
                      icon={<ArrowRightIcon className="h-4 w-4 shrink-0" />}
                      onAction={() => openCheckoutModal(pkg.id)}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </SectionWrapper>

        {/* FAQ Accordion */}
        <SectionWrapper id="faq" surface="default" ariaLabelledBy="faq-heading">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="faq-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              {copy.faqHeading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {copy.faqSubheading}
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-3xl">
            <FaqAccordion items={data.faqs} />
          </div>
        </SectionWrapper>

        {/* Final Quick Order / WhatsApp Pre-filled Form */}
        <SectionWrapper
          id="order"
          surface="subtle"
          ariaLabelledBy="order-heading"
        >
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <h2
                id="order-heading"
                className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                {copy.orderHeading}
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                {copy.orderSubheading}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
              <QuickOrderForm
                packages={data.packages}
                selectedPackageId={selectedPackageId}
                onSelectPackage={setSelectedPackageId}
                whatsappNumber={data.brand.whatsappNumber}
                copy={orderFormCopy}
              />
            </div>
          </div>
        </SectionWrapper>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-border bg-card pb-24 pt-10 md:pb-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <CoffeeDropLogo className="h-6 w-6 text-primary" />
            <span className="text-sm font-bold text-foreground">
              {data.brand.name}
            </span>
          </div>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {copy.footerNote}
          </p>
          <p className="text-xs text-muted-foreground">
            {copy.footerCopyright} • {copy.footerMadeWith}
          </p>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar */}
      <StickyCtaBar
        label={copy.stickyLabel}
        ctaLabel={copy.stickyCta}
        promoPrice={data.promo.promoPrice}
        regularPrice={data.promo.regularPrice}
        onOrderClick={() => openCheckoutModal("solo")}
      />

      {/* Quick Checkout Modal */}
      <QuickOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={copy.modalTitle}
        subtitle={copy.modalSubtitle}
        closeLabel={copy.closeLabel}
        packages={data.packages}
        selectedPackageId={selectedPackageId}
        onSelectPackage={setSelectedPackageId}
        whatsappNumber={data.brand.whatsappNumber}
        copy={orderFormCopy}
      />
    </div>
  );
}
