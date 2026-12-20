import type { ReactNode } from "react";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: "default" | "subtle";
  ariaLabelledBy?: string;
}

export function SectionWrapper({
  id,
  children,
  className = "",
  surface = "default",
  ariaLabelledBy,
}: SectionWrapperProps) {
  const surfaceClass =
    surface === "subtle"
      ? "bg-surface-subtle border-y border-border"
      : "bg-background";

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`${surfaceClass} py-14 sm:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
