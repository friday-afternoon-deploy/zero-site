import { ChevronDown } from "lucide-react";

/** Accordéons accessibles basés sur <details> (clavier et lecteurs d'écran natifs). */
export function Accordion({
  items,
  headingLevel = "h3",
}: {
  items: { q: string; a: string }[];
  headingLevel?: "h3" | "h4";
}) {
  const H = headingLevel;
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <H className="font-sans text-[1.0625rem] font-semibold text-ink">{item.q}</H>
            <ChevronDown
              size={20}
              strokeWidth={1.5}
              aria-hidden
              className="shrink-0 text-charcoal transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="max-w-prose pb-5 text-charcoal">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
