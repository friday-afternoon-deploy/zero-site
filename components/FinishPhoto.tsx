import Image from "next/image";
import { PhoneArt } from "./PhoneArt";
import { cx } from "./ui";
import { finishImages } from "@/content/images";
import type { Finish } from "@/content/products";

/**
 * Photo de dos d'une finition (content/images.ts), ou illustration si la photo manque.
 * La hauteur est fixée par `className` (ex. h-60) ; la largeur suit les proportions.
 */
export function FinishPhoto({
  finish,
  className,
  sizes = "220px",
  priority,
  label,
}: {
  finish: Finish;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: string;
}) {
  const img = finishImages[finish.id];
  if (!img?.src)
    return (
      <PhoneArt
        color={finish.color}
        accent={finish.accent}
        className={cx("w-auto", className)}
        label={label}
      />
    );
  return (
    <Image
      src={img.src}
      width={img.width}
      height={img.height}
      alt={label ?? img.alt}
      sizes={sizes}
      priority={priority}
      className={cx("w-auto rounded-[14px] object-contain", className)}
    />
  );
}
