"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: React.ReactNode;
  variant?: "primary" | "accent";
}

export function SkillCard({ title, skills, icon, variant = "primary" }: SkillCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative h-full perspective-1000"
    >
      <div
        style={{
          transform: "translateZ(75px)",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "group relative flex flex-col h-full rounded-2xl border bg-card p-8 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,136,0.15)]",
          variant === "primary" ? "border-primary/20" : "border-accent/20"
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className={cn(
            "p-3 rounded-xl bg-background border",
            variant === "primary" ? "text-primary border-primary/30" : "text-analogous-green border-accent/30"
          )}>
            {icon}
          </div>
          <div className={cn(
            "h-1.5 w-12 rounded-full",
            variant === "primary" ? "bg-primary/20" : "bg-accent/20"
          )} />
        </div>
        
        <h3 className="font-headline text-xl font-bold mb-4 tracking-tight uppercase">
          {title}
        </h3>
        
        <ul className="space-y-3 flex-grow">
          {skills.map((skill, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              <span className={cn(
                "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                variant === "primary" ? "bg-primary" : "bg-accent"
              )} />
              {skill}
            </li>
          ))}
        </ul>

        <div className={cn(
          "absolute inset-0 -z-10 rounded-2xl opacity-0 transition-opacity group-hover:opacity-10 blur-xl",
          variant === "primary" ? "bg-primary" : "bg-accent"
        )} />
      </div>
    </motion.div>
  );
}
