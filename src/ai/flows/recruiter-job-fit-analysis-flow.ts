'use server';
/**
 * @fileOverview This file implements a Genkit flow for analyzing a job description against Meganathan P's skills and experience.
 *
 * - recruiterJobFitAnalysis - A function that analyzes the job description to assess Meganathan's fit.
 * - RecruiterJobFitAnalysisInput - The input type for the recruiterJobFitAnalysis function.
 * - RecruiterJobFitAnalysisOutput - The return type for the recruiterJobFitAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecruiterJobFitAnalysisInputSchema = z.object({
  jobDescription: z.string().describe('The job description to analyze.'),
});
export type RecruiterJobFitAnalysisInput = z.infer<
  typeof RecruiterJobFitAnalysisInputSchema
>;

const RecruiterJobFitAnalysisOutputSchema = z.object({
  overallFit: z
    .string()
    .describe(
      "A concise summary of Meganathan's overall fit for the role, highlighting key strengths."
    ),
  hrSkillAlignment: z
    .array(z.string())
    .describe(
      "List of Meganathan's HR skills that align with the job description."
    ),
  technicalSkillAlignment: z
    .array(z.string())
    .describe(
      "List of Meganathan's technical skills that align with the job description."
    ),
  missingSkills: z
    .array(z.string())
    .describe(
      "List of skills mentioned in the job description that Meganathan might be missing or where he has less experience."
    ),
  recommendations: z
    .string()
    .describe(
      "Recommendations for Meganathan on how to emphasize his skills for this specific role or areas for development."
    ),
});
export type RecruiterJobFitAnalysisOutput = z.infer<
  typeof RecruiterJobFitAnalysisOutputSchema
>;

export async function recruiterJobFitAnalysis(
  input: RecruiterJobFitAnalysisInput
): Promise<RecruiterJobFitAnalysisOutput> {
  return recruiterJobFitAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recruiterJobFitAnalysisPrompt',
  input: {schema: RecruiterJobFitAnalysisInputSchema},
  output: {schema: RecruiterJobFitAnalysisOutputSchema},
  prompt: `You are an AI assistant tasked with analyzing a job description and evaluating the fit of an HR & Administration professional named Meganathan P. You need to highlight how his technical and HR skills align with the requirements, providing a detailed analysis.

Here is Meganathan P's profile:

Name: Meganathan P
Role: Human Resources & Administration Professional (Fresher) with a strong technical/data background (AI & Data Science degree, cybersecurity research, structured data systems experience). He is positioned as an "HR professional who understands systems, data, and security."

HR & Administrative Skills:
- Recruitment Coordination & Candidate Screening Support
- Documentation & File Management
- Employee Data Management (HRIS Basics)

Technical & Supporting Skills:
- Cybersecurity Awareness (Data Privacy & Compliance Basics)
- Data Management & Analysis
- Documentation Tools & Digital Record Systems
- Basic Knowledge of HRIS Systems

Education:
- M.Sc. Information Technology — Rathinam Group of Institutions, Coimbatore (Expected 05/2027)
- B.Sc. Computer Science (AI & Data Science) — Dr. SNS Rajalakshmi College of Arts and Science, Coimbatore (05/2025)

Project Experience:
- Electronic Health Record System (Academic Project): Managed and maintained structured employee-like data records with high accuracy, Coordinated workflows among team members to improve process efficiency, Applied documentation and data organization practices aligned with HR administrative functions.

Achievements:
- Authored a publication on cybersecurity — demonstrating research, documentation, and analytical skills
- Solved 30+ analytical problems — structured thinking and problem-solving ability
- Active contributor to team-based academic projects — coordination and timely delivery

Now, analyze the following Job Description against Meganathan P's profile. Provide a comprehensive output as a JSON object, adhering strictly to the RecruiterJobFitAnalysisOutputSchema.

Job Description: {{{jobDescription}}}
`,
});

const recruiterJobFitAnalysisFlow = ai.defineFlow(
  {
    name: 'recruiterJobFitAnalysisFlow',
    inputSchema: RecruiterJobFitAnalysisInputSchema,
    outputSchema: RecruiterJobFitAnalysisOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
