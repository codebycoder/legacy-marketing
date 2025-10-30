"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
  href?: string;
  onClick?: () => void;
}

export default function CTAButton({
  children,
  variant = "primary",
  size = "lg",
  className,
  href,
  onClick,
}: CTAButtonProps) {
  const baseClasses = cn(
    "font-semibold transition-all duration-200 rounded-xl",
    variant === "primary" &&
      "bg-[var(--color-tigers-eye)] hover:bg-[var(--color-tigers-eye)]/90 text-white shadow-lg hover:shadow-xl",
    variant === "secondary" &&
      "bg-[var(--color-earth-yellow)] hover:bg-[var(--color-earth-yellow)]/90 text-[var(--color-pakistan-green)]",
    variant === "outline" &&
      "border-2 border-[var(--color-legacy-muted)] text-[var(--color-pakistan-green)] hover:bg-[var(--color-legacy-muted)]/40",
    size === "lg" && "px-8 py-4 text-base",
    size === "sm" && "px-4 py-2 text-sm",
    size === "default" && "px-6 py-3 text-sm",
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <Button
      className={baseClasses}
      size={size}
      variant={variant === "outline" ? "outline" : "default"}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

