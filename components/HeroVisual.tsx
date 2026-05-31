"use client";

import { motion } from "framer-motion";
import { Check } from "./Icons";

const easeExpo = [0.16, 1, 0.3, 1] as const;

function TermLine({
  prompt,
  children,
  dim,
}: {
  prompt?: boolean;
  children: React.ReactNode;
  dim?: boolean;
}) {
  return (
    <div className="flex gap-2">
      {prompt && <span className="text-[#D97757]">❯</span>}
      <span className={dim ? "text-white/45" : "text-white/85"}>{children}</span>
    </div>
  );
}

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] select-none" aria-hidden="true">
      {/* soft glow */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-primary/10 blur-3xl" />

      {/* Laptop / Mac terminal */}
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 6 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: easeExpo, delay: 0.15 }}
        className="relative rounded-2xl border border-black/10 bg-[#2a2622] p-2 shadow-[var(--shadow-elevation-4)]"
        style={{ transformPerspective: 1000 }}
      >
        {/* window chrome */}
        <div className="flex items-center gap-1.5 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e06c5b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8c15a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#79b36b]" />
          <span className="ml-3 font-mono text-[0.62rem] tracking-wide text-white/40">
            claude-code — sessão@macbook
          </span>
        </div>
        {/* terminal body */}
        <div className="space-y-1.5 rounded-xl bg-[#1d1a17] px-4 py-4 font-mono text-[0.7rem] leading-relaxed sm:text-[0.74rem]">
          <TermLine prompt>claude deploy --prod</TermLine>
          <TermLine dim>› analisando alterações em /app …</TermLine>
          <TermLine dim>› build estático gerado · 142 kB</TermLine>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-[#79b36b]">●</span>
            <span className="text-white/80">publicando no edge</span>
            <span className="ml-auto text-white/40">78%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: "12%" }}
              animate={{ width: "78%" }}
              transition={{ duration: 2.4, ease: easeExpo, delay: 0.8 }}
              className="h-full rounded-full bg-[#D97757]"
            />
          </div>
          <TermLine dim>› aguardando confirmação remota…</TermLine>
        </div>
      </motion.div>

      {/* Floating phone — the remote control */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, ease: easeExpo, delay: 0.5 }}
        className="absolute -bottom-10 -right-2 w-[34%] min-w-[138px] max-w-[180px] sm:-right-6"
      >
        <div className="animate-float rounded-[1.6rem] border border-black/10 bg-card p-1.5 shadow-[var(--shadow-elevation-4)]">
          <div className="overflow-hidden rounded-[1.25rem] bg-surface-1">
            {/* phone status bar */}
            <div className="flex items-center justify-between px-3.5 pt-2.5 text-[0.55rem] font-medium text-foreground/55">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-foreground/40" />
                <span className="h-1 w-1 rounded-full bg-foreground/40" />
                <span className="h-1 w-3 rounded-[2px] bg-foreground/40" />
              </span>
            </div>
            {/* header */}
            <div className="flex items-center gap-2 px-3.5 pb-2 pt-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-[7px] bg-primary/15">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse-soft" />
              </span>
              <div className="leading-tight">
                <p className="text-[0.6rem] font-semibold text-foreground">Claude Code</p>
                <p className="text-[0.5rem] text-[#5d8f51]">sessão ativa</p>
              </div>
            </div>
            {/* push notification */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeExpo, delay: 2.6 }}
              className="mx-2.5 mb-2 flex items-center gap-1.5 rounded-lg border border-border bg-card px-2 py-1.5 shadow-[var(--shadow-elevation-1)]"
            >
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#5d8f51]/15">
                <Check className="h-2.5 w-2.5 text-[#5d8f51]" strokeWidth={2.4} />
              </span>
              <span className="text-[0.52rem] font-medium leading-tight text-foreground">
                Deploy publicado
              </span>
            </motion.div>
            {/* mini terminal */}
            <div className="mx-2.5 mb-2 space-y-1 rounded-lg bg-[#1d1a17] px-2.5 py-2 font-mono text-[0.5rem] leading-snug">
              <p className="text-[#D97757]">❯ deploy --prod</p>
              <p className="text-white/55">build ok · edge ✓</p>
            </div>
            {/* button */}
            <div className="px-2.5 pb-3">
              <div className="flex items-center justify-center gap-1 rounded-full bg-primary py-2 text-[0.55rem] font-semibold text-primary-foreground">
                Disparar deploy
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Signal connector */}
      <svg
        className="pointer-events-none absolute -bottom-2 right-[28%] -z-0 h-16 w-24 overflow-visible"
        viewBox="0 0 100 60"
        fill="none"
      >
        <path
          d="M4 8 C 40 8, 60 50, 92 50"
          stroke="#D97757"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="3 5"
          strokeLinecap="round"
          className="animate-dash"
        />
      </svg>
    </div>
  );
}
