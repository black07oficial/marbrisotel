"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
  once?: boolean;
  mode?: "word" | "letter";
}

export function AnimatedText({ text, className, as: Component = "h2", once = false, mode = "word" }: AnimatedTextProps) {
  // Split text into words or letters to animate individually
  const items = mode === "word" ? text.split(" ") : text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  } as const;

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  } as const;

  const MotionComponent = motion.create(Component as any);

  return (
    <MotionComponent
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-100px" }}
      className={className}
    >
      {items.map((item, index) => (
        <motion.span 
          variants={child} 
          style={{ 
            marginRight: mode === "word" ? "0.25em" : "0",
            display: item === " " ? "inline-block" : "inline",
            width: item === " " ? "0.25em" : "auto"
          }} 
          key={index}
        >
          {item}
        </motion.span>
      ))}
    </MotionComponent>
  );
}
