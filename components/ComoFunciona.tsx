import { RevealGroup, RevealItem } from "./Reveal";
import { SectionLabel } from "./Primitives";
import { Bolt, Terminal, Wand, BellAlert, ArrowRight, ArrowDown } from "./Icons";

const passos = [
  {
    icon: Bolt,
    titulo: "Você aciona",
    desc: "Do celular, por chamada de API, por agendamento cron ou por um webhook externo.",
  },
  {
    icon: Terminal,
    titulo: "A sessão inicia",
    desc: "O Claude Code recebe o gatilho e abre uma sessão de trabalho no ambiente.",
  },
  {
    icon: Wand,
    titulo: "O agente trabalha",
    desc: "Lê o código, edita arquivos, roda testes e gera o build — de forma autônoma.",
  },
  {
    icon: BellAlert,
    titulo: "Você é avisado",
    desc: "Um push avisa quando termina ou precisa de você. Aprove de onde estiver.",
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-60">
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      <div className="container-lp relative">
        <RevealGroup className="max-w-2xl">
          <RevealItem>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-primary">
              Como funciona
            </span>
          </RevealItem>
          <RevealItem as="h2" className="mt-5 text-step-5 leading-[1.05] text-ink-foreground">
            Do gatilho ao aviso, em quatro etapas.
          </RevealItem>
          <RevealItem as="p" className="mt-6 text-step-1 leading-relaxed text-ink-muted">
            O fluxo é sempre o mesmo, não importa de onde parte o comando. Você dispara,
            a sessão roda sozinha e o Claude Code te chama de volta quando importa.
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="mt-16 grid gap-x-4 gap-y-10 lg:grid-cols-4">
          {passos.map((p, i) => {
            const Icon = p.icon;
            const last = i === passos.length - 1;
            return (
              <RevealItem key={p.titulo} className="relative">
                <div className="flex flex-col">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-primary">
                      <Icon className="h-6 w-6" />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[0.62rem] font-bold text-primary-foreground">
                        {i + 1}
                      </span>
                    </span>
                    <h3 className="text-step-2 leading-tight text-ink-foreground lg:mt-5">
                      {p.titulo}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-xs text-step--1 leading-relaxed text-ink-muted lg:max-w-none">
                    {p.desc}
                  </p>
                </div>

                {/* connector */}
                {!last && (
                  <>
                    <ArrowRight className="absolute -right-3 top-7 hidden h-5 w-5 text-primary/50 lg:block" />
                    <ArrowDown className="mt-6 h-5 w-5 text-primary/40 lg:hidden" />
                  </>
                )}
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* schematic footer line */}
        <RevealGroup className="mt-16">
          <RevealItem className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-center font-mono text-step--2 text-ink-muted">
            <span className="text-primary">RemoteTrigger</span>
            <span className="text-white/25">→</span>
            <span>sessão</span>
            <span className="text-white/25">→</span>
            <span>edita · testa · builda</span>
            <span className="text-white/25">→</span>
            <span className="text-primary">PushNotification</span>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
