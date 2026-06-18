"use client"

import { motion } from "framer-motion";
import { ThreeHero } from "@/components/canvas/ThreeHero";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { SkillCard } from "@/components/portfolio/SkillCard";
import { FitAnalyst } from "@/components/portfolio/FitAnalyst";
import { Timeline } from "@/components/portfolio/Timeline";
import { Counter } from "@/components/portfolio/AchievementCounter";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Mail, 
  Phone, 
  Linkedin, 
  ChevronRight, 
  Users, 
  Database, 
  ShieldCheck, 
  FileCheck,
  Cpu,
  Brain,
  Code,
  Award,
  BookOpen
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative overflow-hidden bg-background selection:bg-primary selection:text-background">
      {/* Sticky Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md py-3 border-b border-primary/10' : 'bg-transparent py-6'}`}>
        <nav className="container mx-auto px-6 flex items-center justify-between">
          <div className="font-headline font-bold text-xl tracking-tighter text-glow">
            SYNCRA<span className="text-primary">HR</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-mono uppercase tracking-widest">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#fit-analyst" className="hover:text-primary transition-colors">AI Match</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10 font-mono">
            <FileText className="mr-2 h-4 w-4" /> RESUME
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <ThreeHero />
        <div className="container mx-auto px-6 z-10 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-headline text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight">
                Meganathan <span className="text-primary italic">P</span>
              </h1>
              <p className="font-headline text-xl md:text-3xl font-light text-muted-foreground uppercase tracking-[0.2em] mt-4">
                Human Resources <span className="text-primary">&</span> Administration
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs md:text-sm font-mono text-primary/80"
            >
              <span className="flex items-center gap-1">Employee Lifecycle</span>
              <span className="w-1.5 h-1.5 bg-primary/30 rounded-full" />
              <span className="flex items-center gap-1">Recruitment Tech</span>
              <span className="w-1.5 h-1.5 bg-primary/30 rounded-full" />
              <span className="flex items-center gap-1">HR Data & Compliance</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex items-center justify-center gap-6"
            >
              <Button size="lg" className="bg-primary text-background hover:bg-analogous-green font-bold px-8 py-6 uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(57,255,136,0.2)]">
                View Portfolio <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="ghost" size="lg" className="hover:bg-primary/10 text-primary/80 uppercase tracking-widest text-sm font-bold">
                Get In Touch
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
          <span className="text-[10px] font-mono uppercase tracking-[0.3em]">Scroll</span>
        </motion.div>
      </section>

      {/* About Summary */}
      <section id="about" className="py-32 bg-grid relative">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Strategic HR Professional" 
            subtitle="Bridging the gap between human management and technical efficiency."
          />
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xl md:text-2xl leading-relaxed text-foreground/80 font-light">
              Detail-oriented HR fresher skilled in employee data management, recruitment support, and administrative coordination. 
              Familiar with HR operations, onboarding, documentation, and compliance. 
              Eager to contribute to efficient HR practices and employee lifecycle management 
              with a <span className="text-primary font-bold">technical-edge</span> background in AI, Data Science, and Cybersecurity.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section id="skills" className="py-32 bg-card/20 border-y border-primary/5">
        <div className="container mx-auto px-6">
          <SectionHeading title="Skill Matrix" subtitle="Core competencies across HR operations and supporting technical systems." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <SkillCard 
              title="HR & Administration" 
              icon={<Users />}
              variant="primary"
              skills={[
                "Recruitment Coordination & Screening Support",
                "Documentation & File Management",
                "Employee Data Management (HRIS Basics)",
                "Workflow Optimization & Process Design",
                "Compliance & Internal Audit Support"
              ]} 
            />
            <SkillCard 
              title="Technical & Supporting" 
              icon={<Cpu />}
              variant="accent"
              skills={[
                "Cybersecurity Awareness & Data Privacy",
                "Advanced Data Management & Analysis",
                "Digital Record Systems Implementation",
                "Basic Knowledge of HRIS Frameworks",
                "AI-Driven Recruitment Tool Proficiency"
              ]} 
            />
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-32">
        <div className="container mx-auto px-6">
          <SectionHeading title="Professional Journey" subtitle="Academic foundations and project implementations." />
          <Timeline />
        </div>
      </section>

      {/* AI Fit Analyst */}
      <section id="fit-analyst" className="py-32 bg-primary/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading 
            title="AI Match Analysis" 
            subtitle="Let our GenAI system map my profile to your specific job requirements."
          />
          <FitAnalyst />
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-32 border-t border-primary/10">
        <div className="container mx-auto px-6">
          <SectionHeading title="Impact Metrics" subtitle="Quantitative results and academic milestones." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Counter 
              icon={<Code size={32} />} 
              end={30} 
              suffix="+" 
              label="Analytical Problems Solved" 
            />
            <Counter 
              icon={<BookOpen size={32} />} 
              end={1} 
              label="Research Publication Authored" 
            />
            <Counter 
              icon={<Award size={32} />} 
              end={100} 
              suffix="%" 
              label="Project Delivery Precision" 
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-dark-system relative border-t border-primary/10">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading title="Sync Up" subtitle="Interested in a technical-edge HR perspective? Let's connect." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            <a href="mailto:meganathanpunniya@gmail.com" className="group p-8 rounded-2xl bg-card border border-primary/10 hover:border-primary/40 transition-all">
              <Mail className="mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" size={24} />
              <div className="text-sm font-mono text-muted-foreground mb-1 uppercase tracking-widest">Email</div>
              <div className="text-foreground font-headline font-bold truncate">meganathanpunniya@gmail.com</div>
            </a>
            
            <a href="tel:+919342162750" className="group p-8 rounded-2xl bg-card border border-primary/10 hover:border-primary/40 transition-all">
              <Phone className="mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" size={24} />
              <div className="text-sm font-mono text-muted-foreground mb-1 uppercase tracking-widest">Phone</div>
              <div className="text-foreground font-headline font-bold">+91 9342162750</div>
            </a>
            
            <a href="https://linkedin.com/in/meganathan-punniyarajan-039b4a249" target="_blank" rel="noopener noreferrer" className="group p-8 rounded-2xl bg-card border border-primary/10 hover:border-primary/40 transition-all">
              <Linkedin className="mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" size={24} />
              <div className="text-sm font-mono text-muted-foreground mb-1 uppercase tracking-widest">LinkedIn</div>
              <div className="text-foreground font-headline font-bold">Meganathan P</div>
            </a>
          </div>

          <div className="max-w-lg mx-auto p-12 bg-primary/5 rounded-3xl border border-primary/10">
            <h4 className="font-headline text-2xl font-bold mb-6">Ready to innovate your HR operations?</h4>
            <Button size="lg" className="w-full bg-primary text-background font-bold py-6 uppercase tracking-[0.2em]">
              Send A Message
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/5 bg-background">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
          <div>© 2024 Meganathan P. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Digital Portfolio</span>
          </div>
          <div>Built with <span className="text-primary">Syncra-3D</span> technology.</div>
        </div>
      </footer>
    </div>
  );
}
