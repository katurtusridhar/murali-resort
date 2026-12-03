"use client";

import { motion, useReducedMotion, Variants } from "motion/react";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
}

export default function TextReveal({
  text,
  className = "",
  delay = 0,
  as = "h2",
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const lines = text.split("\n");

  if (reduced) {
    const PlainTag = as;
    return (
      <PlainTag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </PlainTag>
    );
  }

  const container: Variants = {
    hidden: { opacity: 0.01 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.02, delayChildren: delay },
    },
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
    hidden: {
      opacity: 0.01,
      y: "55%",
    },
  };

  const Component = as === "h1" ? motion.h1 : as === "h3" ? motion.h3 : motion.h2;

  return (
    <Component
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className={`flex flex-wrap ${className}`}
      aria-label={text}
    >
      <span aria-hidden="true" className="contents">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="flex flex-wrap w-full">
            {line.split(" ").map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block whitespace-nowrap">
                <span className="inline-block overflow-hidden">
                  <motion.span variants={child} className="inline-block">
                    {word}
                  </motion.span>
                </span>
                <span className="inline-block">&nbsp;</span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </Component>
  );
}
