import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./Icons";

export function CTAButton({
  children,
  href,
  className,
  withArrow = true,
  external = false,
}: {
  children: ReactNode;
  href: string;
  className?: string;
  withArrow?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-step--1 font-medium text-primary-foreground",
        "shadow-[var(--shadow-glow-primary)] transition-all duration-300 ease-[var(--ease-out-expo)]",
        "hover:-translate-y-0.5 hover:brightness-[1.04] active:translate-y-0 active:scale-[0.98]",
        className,
      )}
    >
      {children}
      {withArrow && (
        <ArrowRight className="h-[1.05em] w-[1.05em] transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1" />
      )}
    </a>
  );
}

export function GhostLink({
  children,
  href,
  className,
  external = false,
}: {
  children: ReactNode;
  href: string;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center gap-1.5 text-step--1 font-medium text-foreground/80 transition-colors duration-300 hover:text-foreground",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted-foreground",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-primary">
      {children}
    </span>
  );
}
