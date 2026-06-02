"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SectionHeader({ title, subtitle, className, align = "left" }) {
  return (
    <div className={cn(
      "mb-12 md:mb-20",
      align === "center" ? "text-center" : "text-left",
      className
    )}>
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-neutral-500 mb-4 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className={cn(
          "h-px bg-gradient-to-r from-neutral-800 to-transparent mt-6 origin-left",
          align === "center" && "mx-auto origin-center w-24"
        )}
      />
    </div>
  );
}
