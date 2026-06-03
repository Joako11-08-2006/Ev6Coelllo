"use client";

import { Loader2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ButtonProps } from "@/components/ui/button";

export type ActionButtonVariant = "primary" | "secondary";

interface ActionButtonProps extends Omit<ButtonProps, "variant"> {
  variant?: ActionButtonVariant;
  loading?: boolean;
  label: string;
}

export function ActionButton({
  variant = "primary",
  loading = false,
  disabled = false,
  label,
  className,
  onClick,
  ...props
}: ActionButtonProps) {
  const shadcnVariant = variant === "primary" ? "default" : "outline";

  return (
    <Button
      variant={shadcnVariant}
      disabled={disabled || loading}
      onClick={onClick}
      className={cn(
        "min-w-[120px] transition-all duration-200",
        loading && "cursor-not-allowed",
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Cargando...
        </>
      ) : (
        label
      )}
    </Button>
  );
}
