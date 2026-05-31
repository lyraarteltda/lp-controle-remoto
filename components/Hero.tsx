"use client";

import { motion, type Variants } from "framer-motion";
import { HeroVisual } from "./HeroVisual";
import { CTAButton, GhostLink, Eyebrow } from "./Primitives";
import { ArrowDown, BellAlert, Webhook, Clock, Bolt } from "./Icons";

const easeExpo = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: { opacity: 1 },
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeExpo } },
};

const chips = [
  { icon: BellAlert, label: "Push notifications" },
  { icon: Webhook, label: "Webhooks" },
  { icon: Clock, label: "Agendamento cron" },
  { icon: Bolt, label: "RemoteTrigger" },
];

export function Hero() {
  return (
    <section id="topo" className="grain relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-28">
      {/* ambient warm wash */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full bg-primary/[0.07] blur-[120px]" />
        <div className="absolute -left-[15%] top-1/3 h-[32rem] w-[32rem] rounded-full bg-[#caa07a]/10 blur-[120px]" />
      </div>

      <div className="container-lp">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* copy */}
          <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
            <motion.div variants={item}>
              <Eyebrow>Claude Code · Controle Remoto</Eyebrow>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-step-7 leading-[1.02] tracking-[-0.02em]"
            >
              Programe de <span className="italic text-primary">qualquer&nbsp;lugar</span>.
              <br className="hidden sm:block" /> O Claude Code cuida do resto.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-step-1 leading-relaxed text-muted-foreground"
            >
              Dispare deploys pelo celular, agende tarefas para rodarem de madrugada e
              receba um push no instante em que um build quebra. Você comanda — o agente
              executa, mesmo com você longe da máquina.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
              <CTAButton href="#comecar">Começar agora</CTAButton>
              <GhostLink href="#como-funciona">
                Ver como funciona
                <ArrowDown className="h-[1em] w-[1em] transition-transform duration-300 group-hover:translate-y-0.5" />
              </GhostLink>
            </motion.div>

            <motion.ul variants={item} className="mt-10 flex flex-wrap gap-2.5">
              {chips.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-step--2 text-muted-foreground"
                >
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* visual */}
          <div className="relative lg:pl-4">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
