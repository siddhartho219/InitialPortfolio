"use client";

import type { ReactNode } from "react";

import { motion } from "framer-motion";

import { fadeUp } from "@/lib/motion";

/** One column of the Experience grid; fades up inside AnimateSection's stagger. */
export default function ExperienceColumn({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div className={`experience__column ${className}`.trim()} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
