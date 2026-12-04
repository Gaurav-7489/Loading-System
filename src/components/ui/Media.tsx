"use client";

import { useState } from "react";
import { asset } from "@/lib/site";
import type { Img } from "@/lib/media";
import { cn } from "@/lib/utils";

/**
 * Responsive image with reserved space (aspect-ratio box), lazy loading and a
 * visible fallback if the file fails to load. Product renders sit on a light
 * neutral panel ("contain"); photography fills the frame ("cover").
 */
export function Media({
  img,
  ratio,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
  imgClassName,
  alt,
}: {
  img: Img;
  /** CSS aspect-ratio for the frame, e.g. "4 / 3". Defaults to the image's own ratio. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Override the registry alt (use "" when the image is decorative next to a text label). */
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);
  const largest = img.widths[img.widths.length - 1];
  const srcSet = img.widths.map((w) => `${asset(`${img.base}-${w}.webp`)} ${w}w`).join(", ");
  return (
    <div
      className={cn("relative overflow-hidden", img.fit === "contain" ? "bg-paper-2" : "bg-paper-3", className)}
      style={{ aspectRatio: ratio ?? `${img.w} / ${img.h}` }}
    >
      {failed ? (
        <div className="absolute inset-0 grid place-items-center p-4 text-center text-[13px] text-muted" role="img" aria-label={alt ?? img.alt}>
          Image unavailable
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(`${img.base}-${largest}.webp`)}
          srcSet={srcSet}
          sizes={sizes}
          width={img.w}
          height={img.h}
          alt={alt ?? img.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 size-full",
            img.fit === "contain" ? "object-contain p-[8%] mix-blend-multiply" : "object-cover",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
