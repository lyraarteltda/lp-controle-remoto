import { RevealGroup, RevealItem } from "./Reveal";
import { CTAButton } from "./Primitives";
import { Github } from "./Icons";

export function CtaFinal() {
  return (
    <section id="comecar" className="relative py-24 md:py-32">
      <div className="container-lp">
        <RevealGroup className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-card px-6 py-16 text-center shadow-[var(--shadow-elevation-3)] md:px-12 md:py-24">
          {/* warm wash */}
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute left-1/2 top-[-30%] h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-primary/[0.12] blur-[110px]" />
            <div className="absolute bottom-[-40%] left-1/2 h-[24rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#caa07a]/15 blur-[110px]" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <RevealItem className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-primary">
              Comece agora
            </RevealItem>
            <RevealItem as="h2" className="mt-5 text-step-6 leading-[1.04]">
              Coloque o Claude Code ao alcance de um toque.
            </RevealItem>
            <RevealItem as="p" className="mx-auto mt-6 max-w-xl text-step-1 leading-relaxed text-muted-foreground">
              Instale, conecte os seus gatilhos e deixe o trabalho avançar — com você no
              comando, de qualquer lugar.
            </RevealItem>

            {/* install command */}
            <RevealItem className="mx-auto mt-9 flex max-w-md items-center gap-3 rounded-xl border border-border bg-ink px-4 py-3 text-left font-mono text-step--1 text-ink-foreground">
              <span className="text-primary">$</span>
              <code className="truncate">npm install -g @anthropic-ai/claude-code</code>
            </RevealItem>

            <RevealItem className="mt-8 flex flex-col items-center justify-center gap-x-5 gap-y-4 sm:flex-row">
              <CTAButton href="https://docs.claude.com/en/docs/claude-code" external>
                Instalar o Claude Code
              </CTAButton>
              <a
                href="https://github.com/anthropics/claude-code"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-card/60 px-6 py-3.5 text-step--1 font-medium text-foreground transition-all duration-300 hover:border-foreground/30 hover:bg-card"
              >
                <Github className="h-[1.1em] w-[1.1em]" />
                Ver no GitHub
              </a>
            </RevealItem>

            <RevealItem as="p" className="mt-7 text-step--2 text-muted-foreground">
              Disponível em macOS, Linux e Windows · terminal, desktop, web e IDE
            </RevealItem>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
