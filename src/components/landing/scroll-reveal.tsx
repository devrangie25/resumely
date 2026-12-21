"use client";

import { cn } from "cn";
import { useEffect, useRef, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/components/landing/use-prefers-reduced-motion";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: ScrollRevealProps) {
  const reduceMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    if (reduceMotion) return;

    const node = ref.current;
    if (!node) return;

    const play = () => {
      if (playedRef.current) return;
      playedRef.current = true;
      void import("animejs").then(({ animate }) => {
        animate(node, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
          delay,
          ease: "out(3)",
        });
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(node);
    requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        play();
        observer.disconnect();
      }
    });

    return () => observer.disconnect();
  }, [delay, reduceMotion]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}