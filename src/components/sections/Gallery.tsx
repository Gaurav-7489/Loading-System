"use client";

import { useState } from "react";
import type { Img } from "@/lib/media";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/utils";

/** Product gallery: one large image and thumbnail buttons. Works with mouse, touch and keyboard. */
export function Gallery({ images, name }: { images: Img[]; name: string }) {
  const [i, setI] = useState(0);
  const cur = images[i];
  return (
    <figure>
      <Media img={cur} ratio="4 / 3" priority sizes="(min-width: 1024px) 45vw, 100vw" className="rounded-[3px] border border-line" />
      <figcaption className="mt-2 text-[13.5px] text-muted" aria-live="polite">
        {cur.alt}
        {images.length > 1 && (
          <span className="sr-only">
            {" "}
            — image {i + 1} of {images.length}
          </span>
        )}
      </figcaption>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2" aria-label={`${name} images`}>
          {images.map((img, k) => (
            <li key={img.base}>
              <button
                type="button"
                onClick={() => setI(k)}
                aria-pressed={k === i}
                aria-label={`Show image ${k + 1}: ${img.alt}`}
                className={cn(
                  "block w-full overflow-hidden rounded-[3px] border-2 transition-colors",
                  k === i ? "border-signal" : "border-transparent hover:border-line-strong",
                )}
              >
                <Media img={img} ratio="4 / 3" alt="" sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
