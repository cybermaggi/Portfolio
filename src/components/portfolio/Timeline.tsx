"use client"

import { motion } from "framer-motion";
import { Calendar, GraduationCap, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  description?: string[];
  type: 'education' | 'project';
}

const items: TimelineItem[] = [
  {
    id: 1,
    title: "M.Sc. Information Technology",
    subtitle: "Rathinam Group of Institutions, Coimbatore",
    period: "Expected 05/2027",
    type: 'education'
  },
  {
    id: 2,
    title: "Electronic Health Record System",
    subtitle: "Academic Project",
    period: "2024 - 2025",
    description: [
      "Managed and maintained structured employee-like data records with high accuracy",
      "Coordinated workflows among team members to improve process efficiency",
      "Applied documentation and data organization practices aligned with HR functions"
    ],
    type: 'project'
  },
  {
    id: 3,
    title: "B.Sc. Computer Science (AI & Data Science)",
    subtitle: "Dr. SNS Rajalakshmi College of Arts and Science",
    period: "05/2025",
    type: 'education'
  }
];

export function Timeline() {
  return (
    <div className="relative max-w-4xl mx-auto py-10 px-4">
      {/* Central Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
      
      <div className="space-y-12">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={cn(
              "relative flex flex-col md:flex-row items-start md:items-center w-full",
              idx % 2 === 0 ? "md:flex-row-reverse" : ""
            )}
          >
            {/* Timeline Node */}
            <div className="absolute left-[-5px] md:left-1/2 md:translate-x-[-50%] p-1 bg-background border border-primary rounded-full z-10">
              <div className="w-2 h-2 bg-primary rounded-full animate-glow-pulse" />
            </div>

            {/* Content Card */}
            <div className={cn(
              "w-full md:w-[45%] pl-8 md:pl-0",
              idx % 2 === 0 ? "md:pr-12" : "md:pl-12"
            )}>
              <div className="bg-card/40 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/40 transition-colors group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="p-2 rounded-lg bg-primary/10 text-primary">
                    {item.type === 'education' ? <GraduationCap size={18} /> : <Briefcase size={18} />}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-primary/70 font-mono uppercase tracking-widest">
                    <Calendar size={12} />
                    {item.period}
                  </div>
                </div>
                
                <h3 className="font-headline text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground font-medium mb-4">{item.subtitle}</p>
                
                {item.description && (
                  <ul className="space-y-2">
                    {item.description.map((point, i) => (
                      <li key={i} className="text-sm text-foreground/70 flex gap-2">
                        <span className="text-primary mt-1">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
