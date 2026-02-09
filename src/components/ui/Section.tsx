import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  variant?: "default" | "muted" | "primary" | "accent";
}

export function Section({ id, className, children, variant = "default" }: SectionProps) {
  const variants = {
    default: "bg-background",
    muted: "bg-muted/50",
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent",
  };

  return (
    <section
      id={id}
      className={cn("section-padding", variants[variant], className)}
    >
      <div className="container-custom">{children}</div>
    </section>
  );
}
