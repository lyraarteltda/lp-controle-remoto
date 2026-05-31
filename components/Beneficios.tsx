import { RevealGroup, RevealItem } from "./Reveal";
import { SectionLabel } from "./Primitives";
import { InfinityIcon, Wand, Shield, Parallel } from "./Icons";

const beneficios = [
  {
    icon: InfinityIcon,
    titulo: "Produtividade 24/7",
    desc: "Seu fluxo deixa de depender do expediente. O agente avança de madrugada, no fim de semana e nos intervalos — enquanto você vive a vida.",
  },
  {
    icon: Wand,
    titulo: "Computação ambiente",
    desc: "O desenvolvimento vira algo ambiente: presente em segundo plano, pronto para um toque, sem te prender à cadeira para acontecer.",
  },
  {
    icon: Shield,
    titulo: "Tranquilidade",
    desc: "Pare de checar o terminal a cada dez minutos. Se algo importante acontece — ou trava — o push te encontra onde você estiver.",
  },
  {
    icon: Parallel,
    titulo: "Paralelismo real",
    desc: "Várias sessões avançando ao mesmo tempo multiplicam o que uma única pessoa consegue tocar dentro de um mesmo dia.",
  },
];

export function Beneficios() {
  return (
    <section id="beneficios" className="relative py-24 md:py-32">
      <div className="container-lp">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <RevealGroup>
            <RevealItem>
              <SectionLabel>Benefícios</SectionLabel>
            </RevealItem>
            <RevealItem as="h2" className="mt-5 max-w-sm text-step-5 leading-[1.05]">
              Mais do que conveniência: uma nova relação com o seu tempo.
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-sm text-step-0 leading-relaxed text-muted-foreground">
              Controlar o Claude Code à distância muda menos a ferramenta e mais o seu dia.
              O trabalho passa a caber na sua vida — e não o contrário.
            </RevealItem>
          </RevealGroup>

          <RevealGroup className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
            {beneficios.map((b) => {
              const Icon = b.icon;
              return (
                <RevealItem key={b.titulo} className="bg-background">
                  <div className="flex h-full flex-col p-7 transition-colors duration-500 hover:bg-card">
                    <Icon className="h-6 w-6 text-primary" />
                    <h3 className="mt-5 text-step-2 leading-tight text-foreground">{b.titulo}</h3>
                    <p className="mt-3 text-step--1 leading-relaxed text-muted-foreground">
                      {b.desc}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
