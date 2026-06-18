"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { recruiterJobFitAnalysis, RecruiterJobFitAnalysisOutput } from "@/ai/flows/recruiter-job-fit-analysis-flow";
import { Loader2, Sparkles, CheckCircle2, Shield, Zap, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function FitAnalyst() {
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecruiterJobFitAnalysisOutput | null>(null);

  const handleAnalyze = async () => {
    if (!jd.trim()) return;
    setLoading(true);
    try {
      const output = await recruiterJobFitAnalysis({ jobDescription: jd });
      setResult(output);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="bg-card/50 backdrop-blur-md border-primary/20 overflow-hidden">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Sparkles className="w-6 h-6 animate-glow-pulse" />
            <h3 className="font-headline text-2xl font-bold uppercase tracking-wide">AI Job-Fit Analyst</h3>
          </div>
          
          <p className="text-muted-foreground">
            Paste a job description below to see how Meganathan's HR expertise and technical background align with your specific requirements.
          </p>

          <div className="space-y-4">
            <Textarea
              placeholder="Paste Job Description here..."
              className="min-h-[150px] bg-background/50 border-primary/10 focus:border-primary/50"
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
            <Button 
              onClick={handleAnalyze} 
              disabled={loading || !jd.trim()}
              className="w-full h-12 bg-primary text-background hover:bg-analogous-green transition-all font-bold uppercase tracking-widest"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Matrix...
                </>
              ) : (
                "Analyze Candidate Fit"
              )}
            </Button>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-8 border-t border-primary/10 space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="flex items-center gap-2 font-headline font-bold text-lg text-primary uppercase">
                      <Target className="w-5 h-5" /> Overall Fit
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed bg-primary/5 p-4 rounded-lg border border-primary/10">
                      {result.overallFit}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="flex items-center gap-2 font-headline font-bold text-lg text-analogous-green uppercase">
                      <Shield className="w-5 h-5" /> Recommendations
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed bg-accent/5 p-4 rounded-lg border border-accent/10">
                      {result.recommendations}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-headline text-sm font-bold uppercase text-primary/70">HR Alignment</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.hrSkillAlignment.map((skill, i) => (
                        <Badge key={i} variant="outline" className="border-primary/30 text-primary bg-primary/5">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-headline text-sm font-bold uppercase text-analogous-green/70">Tech Synergy</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.technicalSkillAlignment.map((skill, i) => (
                        <Badge key={i} variant="outline" className="border-accent/30 text-analogous-green bg-accent/5">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-headline text-sm font-bold uppercase text-muted-foreground/70">Growth Areas</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.missingSkills.map((skill, i) => (
                        <Badge key={i} variant="secondary" className="opacity-70">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
