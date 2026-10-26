"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  amount?: number;
  sizes?: string;
};

export default function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  amount = 14,
  sizes = "100vw",
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${amount}%`, `-${amount}%`]);

  return (
    <div
      ref={frameRef}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{
          top: `-${amount}%`,
          bottom: `-${amount}%`,
          y: reduced ? 0 : y,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      </motion.div>
    </div>
  );
}
