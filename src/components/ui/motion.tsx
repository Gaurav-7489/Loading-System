import { Children, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Motion primitives. All of them render their final, readable state in the
 * server HTML; the subtle reveal is layered on by RevealObserver (see
 * Providers) and globals.css only when JS is running and motion is allowed.
 */

type RevealProps = {
  children: ReactNode;
  delay?: number; // seconds, kept for API compatibility
  className?: string;
  as?: ElementType;
  id?: string;
};

export function Reveal({ children, delay = 0, className, as: Tag = "div", id }: RevealProps) {
  return (
    <Tag data-reveal="" id={id} className={className} style={{ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Reveals direct children one after another. */
export function Stagger({
  children,
  className,
  stagger = 0.06,
  as: Tag = "div",
  itemAs: Item = "div",
  itemClassName = "h-full",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: ElementType;
  itemAs?: ElementType;
  itemClassName?: string;
}) {
  return (
    <Tag className={className}>
      {Children.toArray(children).map((child, i) => (
        <Item key={i} data-reveal="" className={itemClassName} style={{ "--reveal-delay": `${Math.min(i, 8) * Math.round(stagger * 1000)}ms` } as CSSProperties}>
          {child}
        </Item>
      ))}
    </Tag>
  );
}

/**
 * Heading with optional accent words. Previously a word-by-word animation that
 * hid headings until JS ran; now plain, immediately readable text.
 */
export function SplitText({
  text,
  className,
  as: Tag = "h2",
  accent,
  id,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  accent?: string[];
  id?: string;
  /** @deprecated kept for call-site compatibility */
  delay?: number;
  /** @deprecated kept for call-site compatibility */
  immediate?: boolean;
}) {
  const lines = text.split("\n");
  return (
    <Tag className={className} id={id}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((word, wi, arr) => (
            <span key={wi}>
              <span className={cn(accent?.includes(word) && "text-signal")}>{word}</span>
              {wi < arr.length - 1 && " "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
