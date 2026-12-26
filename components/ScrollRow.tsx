"use client";

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode
} from "react";
import { ChevronRight } from "lucide-react";

type ScrollRowProps = {
  children: ReactNode;
  /** Classes for the scrollable element itself. */
  className?: string;
  /** Classes for the positioning wrapper (e.g. flex-1, edge bleed). */
  wrapperClassName?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "children" | "className">;

/**
 * Horizontally scrolling chip row with a mobile-only "more" hint.
 * While content is still scrolled out of view on the right, a fade and a
 * chevron sit at the right edge so the row reads as swipeable; the hint
 * removes itself once the end is reached. Desktop (sm:) is untouched.
 */
export function ScrollRow({
  children,
  className = "",
  wrapperClassName = "",
  ...rest
}: ScrollRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setHasMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={`relative ${wrapperClassName}`}>
      <div className={className} ref={ref} {...rest}>
        {children}
      </div>
      {hasMore && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex items-center sm:hidden"
        >
          <div className="absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-white" />
          <ChevronRight className="relative mr-0.5 h-4 w-4 shrink-0 text-ink-muted" />
        </div>
      )}
    </div>
  );
}
