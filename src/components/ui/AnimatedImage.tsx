"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
  delay?: number;
}

export function AnimatedImage({ className, containerClassName, delay = 0, ...props }: AnimatedImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      viewport={{ once: false, margin: "-50px" }}
      className={cn("overflow-hidden group", containerClassName)}
    >
      <img
        {...props}
        className={cn("w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105", className)}
      />
    </motion.div>
  );
}
