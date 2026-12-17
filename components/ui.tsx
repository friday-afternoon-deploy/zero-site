import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { TBC } from "@/content/products";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cx("mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className,
  tone = "deep",
}: {
  children: ReactNode;
  className?: string;
  tone?: "deep" | "ink" | "light";
}) {
  return (
    <p
      className={cx(
        "font-sans text-small font-semibold uppercase tracking-eyebrow",
        tone === "deep" && "text-orange-deep",
        tone === "ink" && "text-ink",
        tone === "light" && "text-sand",
        className,
      )}
    >
      {children}
    </p>
  );
}

type Variant = "primary" | "outline" | "ink" | "light" | "outline-light" | "outline-ink";

const buttonBase =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[1rem] font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-orange text-ink hover:bg-[#F7801A]",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-paper",
  ink: "bg-ink text-paper hover:bg-charcoal",
  light: "bg-paper text-ink hover:bg-sand",
  "outline-light": "border border-paper text-paper hover:bg-paper hover:text-ocean",
  "outline-ink": "border border-ink text-ink hover:bg-ink hover:text-paper",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cx(buttonBase, variants[variant], className);
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}

/** Lien texte en orange profond (contraste suffisant sur fond clair). */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx(
        "font-semibold text-orange-deep underline decoration-1 underline-offset-4 hover:decoration-2",
        className,
      )}
      {...props}
    />
  );
}

/** Donnée inconnue, affichée discrètement. */
export function Tbc({ children = TBC, className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "rounded-sm bg-sand px-1.5 py-0.5 font-sans text-small font-normal text-muted",
        className,
      )}
      title="Donnée à compléter par l'équipe ZERO"
    >
      {children}
    </span>
  );
}

/** Affiche un texte, ou le badge Tbc si la valeur contient [à compléter]. */
export function MaybeTbc({ value }: { value: string }) {
  if (value.startsWith("[")) return <Tbc>{value}</Tbc>;
  return <>{value}</>;
}

export function PageHeader({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cx("border-b border-line pb-12 pt-14 md:pb-16 md:pt-20", className)}>
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-display text-display-xl font-black text-ink">{title}</h1>
        {children && (
          <div className="mt-6 max-w-prose text-[1.1875rem] text-charcoal">{children}</div>
        )}
      </Container>
    </header>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
  id,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={cx("max-w-3xl", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={cx("font-display text-display-lg font-black text-ink", eyebrow && "mt-3")}
      >
        {title}
      </Tag>
      {children && <div className="mt-4 max-w-prose text-charcoal">{children}</div>}
    </div>
  );
}

export function FinishDot({
  color,
  accent,
  label,
}: {
  color: string;
  accent?: string;
  label?: string;
}) {
  return (
    <span
      className="relative inline-block h-4 w-4 shrink-0 rounded-full border border-line"
      style={{ background: color }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {accent && (
        <span
          className="absolute bottom-0 right-0 h-2 w-2 rounded-full border border-paper"
          style={{ background: accent }}
        />
      )}
    </span>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-card border border-line bg-sand px-4 py-3 text-small text-charcoal">
      <strong className="font-semibold">Démonstration. </strong>
      {children}
    </p>
  );
}

/** Prix formaté, ou « [à compléter] » si inconnu. */
export function formatOrTbc(value: number | null) {
  if (value === null) return TBC;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(value);
}
