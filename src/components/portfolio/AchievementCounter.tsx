"use client"

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}

export function Counter({ end, duration = 2, suffix = "", label, icon }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-8 rounded-2xl bg-card/30 border border-primary/10 hover:border-primary/30 transition-all group">
      <div className="mb-4 text-primary p-4 rounded-full bg-primary/5 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="text-4xl md:text-5xl font-headline font-bold text-foreground mb-2 flex">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground font-mono uppercase tracking-widest text-center">
        {label}
      </div>
    </div>
  );
}
