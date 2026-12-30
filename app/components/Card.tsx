import type { ReactNode } from "react";

/** A card that goes straight to `href`, or calls `onOpen` when there is nowhere to go. */
export function Card({
  href,
  onOpen,
  className,
  children,
}: {
  href?: string | null;
  onOpen: () => void;
  className: string;
  children: ReactNode;
}) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`group no-underline card-lift ${className}`}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onOpen} className={`group text-left cursor-pointer card-lift ${className}`}>
      {children}
    </button>
  );
}
