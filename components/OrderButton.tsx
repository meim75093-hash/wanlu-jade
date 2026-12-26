"use client";

import type { ReactNode } from "react";
import { openOrder } from "@/lib/order";

type Props = {
  stoneId?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

export function OrderButton({ stoneId, className, children, ariaLabel }: Props) {
  return (
    <button
      aria-label={ariaLabel}
      className={className}
      onClick={() => openOrder(stoneId)}
      type="button"
    >
      {children}
    </button>
  );
}
