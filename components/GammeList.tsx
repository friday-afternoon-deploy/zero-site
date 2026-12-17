"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "./ProductCard";
import { cx } from "./ui";
import { AUDIENCES, products, type Audience } from "@/content/products";

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        "min-h-[44px] rounded-full border px-5 text-[0.95rem] font-medium transition-colors",
        active
          ? "border-ink bg-ink text-paper"
          : "border-line bg-paper text-charcoal hover:border-charcoal",
      )}
    >
      {children}
    </button>
  );
}

export function GammeList() {
  const params = useSearchParams();
  const router = useRouter();
  const usage = (params.get("usage") as Audience | null) ?? null;

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`/gamme${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const list = products.filter((p) => !usage || p.audience === usage);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-start lg:gap-12">
        <fieldset>
          <legend className="text-small font-semibold uppercase tracking-eyebrow text-muted">
            Usage
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip active={!usage} onClick={() => update("usage", null)}>
              Tous
            </Chip>
            {(Object.keys(AUDIENCES) as Audience[]).map((a) => (
              <Chip key={a} active={usage === a} onClick={() => update("usage", a)}>
                {AUDIENCES[a].label}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      {usage && (
        <p className="mt-8 font-display text-display-sm font-bold text-ink">
          {AUDIENCES[usage].promise}
        </p>
      )}

      <p className="mt-6 text-small text-muted" aria-live="polite">
        {list.length} {list.length > 1 ? "modèles" : "modèle"}
      </p>
      <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
