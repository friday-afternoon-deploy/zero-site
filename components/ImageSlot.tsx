import Image from "next/image";
import type { ReactNode } from "react";
import type { BrandImage } from "@/content/images";
import { cx } from "./ui";

/**
 * Affiche une photo de marque si elle est fournie (content/images.ts),
 * sinon un emplacement sable au bon format avec la légende de la photo attendue.
 */
export function ImageSlot({
  image,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  children,
  showCaption = true,
}: {
  image: BrandImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Illustration de remplacement affichée dans l'emplacement. */
  children?: ReactNode;
  showCaption?: boolean;
}) {
  const ratio = `${image.width} / ${image.height}`;
  if (image.src) {
    return (
      <div
        className={cx("relative overflow-hidden rounded-card", className)}
        style={{ aspectRatio: ratio }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <figure
      className={cx("relative flex flex-col overflow-hidden rounded-card bg-sand", className)}
      style={{ aspectRatio: ratio }}
    >
      <div
        role="img"
        aria-label={image.alt}
        className="relative flex min-h-0 flex-1 items-center justify-center"
      >
        {children}
      </div>
      {showCaption && (
        <figcaption className="px-4 pb-3 text-small text-muted">
          Photo attendue : {image.expected}
        </figcaption>
      )}
    </figure>
  );
}
