"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./Icons";

const links = [
  { href: "#o-que-e", label: "O que é" },
  { href: "#casos", label: "Casos de uso" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#beneficios", label: "Benefícios" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-out-expo)]",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-lp flex h-16 items-center justify-between">
        <a href="#topo" className="flex items-center gap-2.5" aria-label="Controle Remoto do Claude Code">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 rounded-[8px] bg-primary/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse-soft" />
          </span>
          <span className="font-serif text-step-0 leading-none">
            Controle&nbsp;Remoto
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-step--1 text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#comecar"
          className="group inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-card/70 px-4 py-2 text-step--1 font-medium text-foreground transition-all duration-300 hover:border-primary/40 hover:bg-card"
        >
          Começar
          <ArrowRight className="h-[1em] w-[1em] transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>
      </nav>
    </header>
  );
}
