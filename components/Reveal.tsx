"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const easeExpo = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: { opacity: 1 },
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeExpo } },
};

export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "ul";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      data-reveal
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "span" | "p" | "h2" | "h3";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag data-reveal className={className} variants={item}>
      {children}
    </MotionTag>
  );
}
