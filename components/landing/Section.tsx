import type { HTMLAttributes, ReactNode } from "react";

/** Shared layout + type scaffolding. */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-container px-4 md:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Serif display heading on the fluid scale from globals.css.
 * `hero` 44→72px, `lg` 36→58px, `md` 24→32px. (`xl` is kept as an alias of
 * `hero` for older pages.)
 */
export function Heading({
  children,
  tone = "light",
  size = "lg",
  className = "",
  as: Tag = "h2",
  ...rest
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  size?: "hero" | "xl" | "lg" | "md";
  className?: string;
  as?: "h1" | "h2" | "h3";
} & HTMLAttributes<HTMLHeadingElement>) {
  const color = tone === "dark" ? "text-white" : "text-ink";
  const scale = {
    hero: "text-hero",
    xl: "text-hero",
    lg: "text-h2",
    md: "text-h3",
  }[size];
  return (
    <Tag
      className={`font-display font-medium text-balance ${scale} ${color} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Italic emphasis inside a serif heading. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-medium italic">{children}</em>;
}

/** Large, light body copy under headings. */
export function Lead({
  children,
  tone = "light",
  className = "",
  ...rest
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
} & HTMLAttributes<HTMLParagraphElement>) {
  const color = tone === "dark" ? "text-white/70" : "text-muted";
  return (
    <p className={`text-lead font-light text-pretty ${color} ${className}`} {...rest}>
      {children}
    </p>
  );
}

/**
 * Mono eyebrow label: a small mint square, then uppercase letter-spaced text.
 * The pattern four of the five reference sites share.
 */
export function Label({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const color = tone === "dark" ? "text-white/60" : "text-muted";
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-label uppercase ${color} ${className}`}
    >
      <span className="h-[7px] w-[7px] shrink-0 bg-mint" aria-hidden />
      {children}
    </span>
  );
}

/** Small label (kept for pricing/FAQ). */
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block text-[15px] font-medium text-muted ${className}`}
    >
      {children}
    </span>
  );
}
