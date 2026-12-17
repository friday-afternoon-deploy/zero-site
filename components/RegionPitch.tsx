"use client";
import { Check } from "lucide-react";
import { REGIONS } from "@/content/products";
import { useRegion } from "@/lib/region";

/** Arguments mis en avant selon la région choisie (Europe : design et réparabilité ; Asie : fiabilité et prix). */
export function RegionPitch({ className }: { className?: string }) {
  const { region } = useRegion();
  return (
    <div className={className}>
      <p className="text-small font-semibold uppercase tracking-eyebrow text-muted">
        Pour vous, en {REGIONS[region].label}
      </p>
      <ul className="mt-3 space-y-2">
        {REGIONS[region].pitch.map((line) => (
          <li key={line} className="flex gap-3">
            <Check
              size={20}
              strokeWidth={1.5}
              className="mt-1 shrink-0 text-orange-deep"
              aria-hidden
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
