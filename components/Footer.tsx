import { Github } from "./Icons";

const links = [
  { href: "#o-que-e", label: "O que é" },
  { href: "#casos", label: "Casos de uso" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#beneficios", label: "Benefícios" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-1">
      <div className="container-lp py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-7 w-7 items-center justify-center">
              <span className="absolute inset-0 rounded-[8px] bg-primary/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <span className="font-serif text-step-0">Controle Remoto · Claude Code</span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-step--1 text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://github.com/anthropics/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-step--1 text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <Github className="h-[1em] w-[1em]" />
              GitHub
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-step--2 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Uma página sobre os recursos de controle remoto do Claude Code.</p>
          <p>Claude Code é um produto da Anthropic. Página por Maestros da IA.</p>
        </div>
      </div>
    </footer>
  );
}
