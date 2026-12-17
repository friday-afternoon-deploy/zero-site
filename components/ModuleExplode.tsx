"use client";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
import { LAYERS, PHONE_VIEWBOX } from "./PhoneArt";
import { Eyebrow } from "./ui";
import type { ModuleId } from "@/content/products";

/** Ordre de la pile vue de dos : la coque dessus, l'écran au fond. */
const ORDER: ModuleId[] = ["coque", "camera", "batterie", "ecran"];
const FINISH = { color: "#EE6E00", accent: "#B34700" };

function useIsSmall() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(max-width: 639px)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(max-width: 639px)").matches,
    () => false,
  );
}

type Labels = Record<ModuleId, string>;

/** Dimensions de la scène : téléphone fermé, et écart entre les modules ouverts. */
function geometry(small: boolean) {
  return small
    ? { width: 130, openScale: 0.56, spacing: 82 }
    : { width: 180, openScale: 0.82, spacing: 190 };
}

function Layer({
  id,
  index,
  progress,
  small,
}: {
  id: ModuleId;
  index: number;
  progress: MotionValue<number>;
  small: boolean;
}) {
  const g = geometry(small);
  const dx = (index - 1.5) * g.spacing;
  const keys = [0.12, 0.42, 0.68, 0.92];
  const x = useTransform(progress, keys, [0, dx, dx, 0]);
  const scale = useTransform(progress, keys, [1, g.openScale, g.openScale, 1]);
  const Art = LAYERS[id];
  return (
    <motion.svg
      viewBox={PHONE_VIEWBOX}
      aria-hidden
      className="absolute left-1/2 top-0 -ml-[var(--half)] h-auto"
      style={{ x, scale, width: g.width, zIndex: 10 - index, originY: 0 }}
    >
      <Art {...FINISH} />
    </motion.svg>
  );
}

function Label({
  text,
  index,
  progress,
  small,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
  small: boolean;
}) {
  const g = geometry(small);
  const opacity = useTransform(progress, [0.36, 0.44, 0.64, 0.72], [0, 1, 1, 0]);
  const y = useTransform(progress, [0.36, 0.44], [8, 0]);
  return (
    <motion.li
      className="absolute w-24 text-center"
      style={{ left: `calc(50% + ${(index - 1.5) * g.spacing}px)`, opacity, y, x: "-50%" }}
    >
      <span className="block text-small font-semibold text-orange-deep">0{index + 1}</span>
      <span className="block font-display text-[0.95rem] font-bold text-ink sm:text-display-sm">
        {text}
      </span>
    </motion.li>
  );
}

function Intro({ t }: { t: Record<string, string> }) {
  return (
    <div className="max-w-2xl text-center">
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-display-lg font-black text-ink">{t.title}</h2>
      <p className="mx-auto mt-4 hidden max-w-prose text-charcoal sm:block">{t.text}</p>
    </div>
  );
}

/** Vue statique (animations réduites) : les quatre modules côte à côte, nommés. */
function StaticView({ labels }: { labels: Labels }) {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
      {ORDER.map((id, i) => {
        const Art = LAYERS[id];
        return (
          <li key={id} className="flex flex-col items-center">
            <svg viewBox={PHONE_VIEWBOX} aria-hidden className="w-28 sm:w-36">
              <Art {...FINISH} />
            </svg>
            <span className="mt-3 text-small font-semibold text-orange-deep">0{i + 1}</span>
            <span className="font-display text-display-sm font-bold text-ink">{labels[id]}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function ModuleExplode({
  labels,
  t,
}: {
  labels: Labels;
  t: { eyebrow: string; title: string; text: string; link: string };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const small = useIsSmall();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const g = geometry(small);

  const link = (
    <Link
      href="/modularite"
      className="mt-10 inline-flex min-h-[44px] items-center font-semibold text-orange-deep underline underline-offset-4"
    >
      {t.link}
    </Link>
  );

  if (reduce) {
    return (
      <section aria-labelledby="explode-title" className="border-y border-line bg-sand/60 py-20">
        <div className="mx-auto flex max-w-site flex-col items-center px-5">
          <Intro t={t} />
          <StaticView labels={labels} />
          {link}
        </div>
      </section>
    );
  }

  const phoneHeight = g.width * 2;

  return (
    <section
      ref={ref}
      aria-label={t.title}
      className="relative h-[260vh] border-y border-line bg-sand/60"
    >
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-5 lg:top-[72px] lg:h-[calc(100vh-72px)]">
        <Intro t={t} />
        <div
          className="relative mt-8 w-full max-w-4xl"
          style={{ height: phoneHeight + 70, ["--half" as string]: `${g.width / 2}px` }}
        >
          {ORDER.map((id, i) => (
            <Layer key={id} id={id} index={i} progress={scrollYProgress} small={small} />
          ))}
          <ul
            className="absolute inset-x-0"
            style={{ top: phoneHeight * g.openScale * 1 + 14 }}
            aria-label="Les quatre modules remplaçables"
          >
            {ORDER.map((id, i) => (
              <Label
                key={id}
                text={labels[id]}
                index={i}
                progress={scrollYProgress}
                small={small}
              />
            ))}
          </ul>
        </div>
        {link}
      </div>
    </section>
  );
}
