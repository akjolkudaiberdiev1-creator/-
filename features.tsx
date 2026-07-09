import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-xl2 border border-line shadow-glass transition-shadow duration-300 hover:shadow-glass-lg",
        className
      )}
      {...props}
    />
  );
}
