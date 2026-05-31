import { RevealGroup, RevealItem } from "./Reveal";
import { SectionLabel } from "./Primitives";

const casos = [
  {
    n: "01",
    title: "Dispare deploys do celular",
    desc: "Aprovou o PR no ônibus? Toque uma vez e o Claude Code roda o build e publica em produção. Você acompanha o progresso na palma da mão.",
    tag: "RemoteTrigger",
    feature: true,
  },
  {
    n: "02",
    title: "Agende tarefas noturnas",
    desc: "Migrações, suíte de testes pesada, geração de relatório. Programe para 3h da manhã e acorde com tudo pronto.",
    tag: "Cron",
  },
  {
    n: "03",
    title: "Saiba quando um build quebra",
    desc: "Em vez de descobrir horas depois, receba um push no instante em que algo falha — e responda ali mesmo.",
    tag: "PushNotification",
  },
  {
    n: "04",
    title: "Retome de qualquer dispositivo",
    desc: "Começou no desktop, continua pelo tablet. A sessão segue viva e você assume o controle de onde estiver.",
    tag: "Sessão remota",
  },
  {
    n: "05",
    title: "Paralelize várias sessões",
    desc: "Dispare três frentes ao mesmo tempo: uma corrige bugs, outra escreve testes, outra atualiza a doc. Tudo em paralelo.",
    tag: "Multi-sessão",
  },
  {
    n: "06",
    title: "Conecte ao seu fluxo",
    desc: "Um push no GitHub aciona a revisão automática do PR. Um evento no n8n inicia a rotina. Webhooks ligam tudo.",
    tag: "Webhooks",
  },
];

export function Casos() {
  return (
    <section id="casos" className="relative bg-surface-1 py-24 md:py-32">
      <div className="container-lp">
        <RevealGroup className="max-w-2xl">
          <RevealItem>
            <SectionLabel>Casos de uso</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="mt-5 text-step-5 leading-[1.05]">
            O que dá para fazer sem estar na frente do computador.
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {casos.map((c) => (
            <RevealItem key={c.n} className={c.feature ? "lg:col-span-2" : ""}>
              <article
                className={`group flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 ${
                  c.feature
                    ? "border-transparent bg-ink text-ink-foreground shadow-[var(--shadow-elevation-3)]"
                    : "border-border bg-card text-foreground shadow-[var(--shadow-elevation-1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevation-2)]"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span
                    className={`font-serif text-step-3 ${
                      c.feature ? "text-primary" : "text-foreground/30"
                    }`}
                  >
                    {c.n}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] ${
                      c.feature
                        ? "border-white/15 text-ink-muted"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {c.tag}
                  </span>
                </div>
                <h3
                  className={`mt-5 text-step-2 leading-tight ${
                    c.feature ? "text-ink-foreground" : "text-foreground"
                  }`}
                >
                  {c.title}
                </h3>
                <p
                  className={`mt-3 max-w-md text-step--1 leading-relaxed ${
                    c.feature ? "text-ink-muted" : "text-muted-foreground"
                  }`}
                >
                  {c.desc}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
