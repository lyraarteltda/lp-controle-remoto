import { RevealGroup, RevealItem } from "./Reveal";
import { SectionLabel } from "./Primitives";
import { Check, XMark } from "./Icons";

const pares = [
  {
    antes: "O deploy espera você chegar em casa e abrir o notebook.",
    depois: "Você dispara o deploy do celular, no instante em que aprova.",
  },
  {
    antes: "Você descobre que o build quebrou horas depois.",
    depois: "Um push avisa no segundo em que algo falha.",
  },
  {
    antes: "Tarefas pesadas roubam o seu horário de trabalho.",
    depois: "Elas rodam de madrugada, agendadas e sozinhas.",
  },
  {
    antes: "Uma tarefa de cada vez, presa à sua mesa.",
    depois: "Várias sessões em paralelo, de qualquer lugar.",
  },
  {
    antes: "Seu progresso para no minuto em que você para.",
    depois: "O progresso continua mesmo com você longe.",
  },
];

export function Comparacao() {
  return (
    <section className="relative bg-surface-sand py-24 md:py-32">
      <div className="container-lp">
        <RevealGroup className="mx-auto max-w-2xl text-center">
          <RevealItem>
            <SectionLabel>Antes e depois</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="mt-5 text-step-5 leading-[1.05]">
            A mesma rotina de dev, com o gargalo removido.
          </RevealItem>
        </RevealGroup>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          {/* Antes */}
          <RevealGroup className="rounded-3xl border border-border bg-card/60 p-7 md:p-8">
            <RevealItem className="mb-6 flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground/45">
                <XMark className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="text-step-1 font-medium text-foreground/60">Sem controle remoto</span>
            </RevealItem>
            <ul className="space-y-4">
              {pares.map((p) => (
                <RevealItem as="li" key={p.antes} className="flex gap-3 text-step--1 leading-relaxed text-muted-foreground">
                  <XMark className="mt-1 h-4 w-4 shrink-0 text-foreground/30" strokeWidth={2} />
                  <span>{p.antes}</span>
                </RevealItem>
              ))}
            </ul>
          </RevealGroup>

          {/* Depois */}
          <RevealGroup className="relative rounded-3xl border border-primary/25 bg-card p-7 shadow-[var(--shadow-glow-primary)] md:p-8">
            <RevealItem className="mb-6 flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="h-4 w-4" strokeWidth={2.4} />
              </span>
              <span className="text-step-1 font-medium text-foreground">Com controle remoto</span>
            </RevealItem>
            <ul className="space-y-4">
              {pares.map((p) => (
                <RevealItem as="li" key={p.depois} className="flex gap-3 text-step--1 leading-relaxed text-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                  <span>{p.depois}</span>
                </RevealItem>
              ))}
            </ul>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
