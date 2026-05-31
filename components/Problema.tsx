import { RevealGroup, RevealItem } from "./Reveal";
import { SectionLabel } from "./Primitives";

const momentos = [
  { hora: "07:12", local: "No transporte", desc: "a caminho do trabalho, longe do teclado" },
  { hora: "14:30", local: "Em reunião", desc: "sem acesso ao terminal por duas horas" },
  { hora: "23:50", local: "Dormindo", desc: "enquanto um build quebra silenciosamente" },
  { hora: "Sáb", local: "Fim de semana", desc: "o notebook ficou fechado em casa" },
];

export function Problema() {
  return (
    <section className="relative bg-surface-sand py-24 md:py-32">
      <div className="container-lp">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <RevealGroup>
            <RevealItem>
              <SectionLabel>O problema</SectionLabel>
            </RevealItem>
            <RevealItem as="h2" className="mt-5 max-w-xl text-step-5 leading-[1.05]">
              O trabalho não para quando você levanta da cadeira.
            </RevealItem>
            <RevealItem as="p" className="mt-7 max-w-lg text-step-1 leading-relaxed text-muted-foreground">
              Um deploy esperando aprovação. Um teste que precisa rodar de madrugada. Um
              build que falhou às 23h. Até agora, qualquer uma dessas coisas exigia você
              sentado na frente do terminal.
            </RevealItem>
            <RevealItem as="p" className="mt-5 max-w-lg text-step-1 leading-relaxed text-muted-foreground">
              O Claude Code é capaz de trabalhar sozinho por horas — mas, sem um jeito de
              acioná-lo e acompanhá-lo à distância,{" "}
              <span className="text-foreground">o gargalo passa a ser a sua presença física.</span>
            </RevealItem>
          </RevealGroup>

          <RevealGroup className="relative">
            <RevealItem className="mb-5 text-step--1 font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Momentos em que você está longe
            </RevealItem>
            <ul className="relative space-y-px overflow-hidden rounded-2xl border border-border bg-card/70">
              {momentos.map((m, i) => (
                <RevealItem
                  as="li"
                  key={m.hora}
                  className={`flex items-center gap-4 px-5 py-4 ${
                    i !== momentos.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="w-12 shrink-0 font-mono text-step--1 text-primary">{m.hora}</span>
                  <span className="h-8 w-px bg-border" />
                  <span className="leading-tight">
                    <span className="block text-step-0 font-medium text-foreground">{m.local}</span>
                    <span className="block text-step--1 text-muted-foreground">{m.desc}</span>
                  </span>
                </RevealItem>
              ))}
            </ul>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
