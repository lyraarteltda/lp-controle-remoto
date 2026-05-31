import { RevealGroup, RevealItem } from "./Reveal";
import { SectionLabel } from "./Primitives";
import { BellAlert, Clock, Webhook } from "./Icons";

export function OQueE() {
  return (
    <section id="o-que-e" className="relative py-24 md:py-32">
      <div className="container-lp">
        <RevealGroup className="max-w-2xl">
          <RevealItem>
            <SectionLabel>O que é</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="mt-5 text-step-5 leading-[1.05]">
            Um painel de controle para o seu agente — onde quer que você esteja.
          </RevealItem>
          <RevealItem as="p" className="mt-6 text-step-1 leading-relaxed text-muted-foreground">
            O Controle Remoto reúne quatro capacidades que tiram o Claude Code de dentro do
            seu terminal e o colocam ao alcance de um toque. Acione, agende, conecte e seja
            avisado — tudo à distância.
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-6">
          {/* Big card — RemoteTrigger */}
          <RevealItem className="md:col-span-4 md:row-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-elevation-2)] transition-shadow duration-500 hover:shadow-[var(--shadow-elevation-3)]">
              <span className="font-mono text-step--2 uppercase tracking-[0.2em] text-primary">
                RemoteTrigger
              </span>
              <h3 className="mt-3 max-w-md text-step-3 leading-tight text-foreground">
                Acione qualquer sessão à distância.
              </h3>
              <p className="mt-4 max-w-md text-step-0 leading-relaxed text-muted-foreground">
                Um toque no celular, uma chamada de API, um gatilho externo: o Claude Code
                recebe a ordem e começa a trabalhar — sem você abrir o notebook.
              </p>

              {/* mini trigger → agent diagram */}
              <div className="mt-auto pt-8">
                <div className="flex items-center gap-3">
                  <DiagramNode label="Toque / API" />
                  <SignalDashes />
                  <DiagramNode label="Sessão" accent />
                  <SignalDashes />
                  <DiagramNode label="Executa" />
                </div>
              </div>
            </article>
          </RevealItem>

          {/* PushNotification */}
          <RevealItem className="md:col-span-2">
            <PillarCard
              icon={<BellAlert className="h-5 w-5" />}
              tag="PushNotification"
              title="Seja avisado na hora."
              desc="Tarefa concluída, build quebrado ou decisão pendente — um push chega ao seu celular no segundo em que acontece."
            />
          </RevealItem>

          {/* Cron */}
          <RevealItem className="md:col-span-3">
            <PillarCard
              icon={<Clock className="h-5 w-5" />}
              tag="Agendamento (cron)"
              title="Agende para rodar sozinho."
              desc="Defina horários — toda madrugada, toda sexta — e deixe tarefas pesadas rodarem enquanto você dorme."
              horizontal
            />
          </RevealItem>

          {/* Webhooks */}
          <RevealItem className="md:col-span-3">
            <PillarCard
              icon={<Webhook className="h-5 w-5" />}
              tag="Webhooks"
              title="Conecte ao resto do seu mundo."
              desc="Um push no GitHub, um pagamento, um evento no n8n: dispare o Claude Code a partir de qualquer webhook."
              horizontal
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}

function PillarCard({
  icon,
  tag,
  title,
  desc,
  horizontal,
}: {
  icon: React.ReactNode;
  tag: string;
  title: string;
  desc: string;
  horizontal?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-elevation-1)] transition-shadow duration-500 hover:shadow-[var(--shadow-elevation-2)]">
      <div className={horizontal ? "flex items-start gap-4" : ""}>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-500 group-hover:bg-primary/15">
          {icon}
        </span>
        <div className={horizontal ? "" : "mt-5"}>
          <span className="font-mono text-step--2 uppercase tracking-[0.18em] text-muted-foreground">
            {tag}
          </span>
          <h3 className="mt-1.5 text-step-2 leading-tight text-foreground">{title}</h3>
          <p className="mt-3 text-step--1 leading-relaxed text-muted-foreground">{desc}</p>
        </div>
      </div>
    </article>
  );
}

function DiagramNode({ label, accent }: { label: string; accent?: boolean }) {
  return (
    <div
      className={`flex h-12 flex-1 items-center justify-center rounded-xl border px-2 text-center text-step--2 font-medium ${
        accent
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-border bg-surface-1 text-foreground"
      }`}
    >
      {label}
    </div>
  );
}

function SignalDashes() {
  return (
    <svg width="22" height="8" viewBox="0 0 22 8" fill="none" className="shrink-0">
      <path
        d="M1 4h20"
        stroke="#D97757"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="2 3"
        strokeLinecap="round"
        className="animate-dash"
      />
    </svg>
  );
}
