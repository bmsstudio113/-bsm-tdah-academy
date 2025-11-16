'use server';

/**
 * @fileOverview Recommends study, organization, and focus techniques tailored to the user's profile.
 *
 * - personalizedTechniquesRecommendations - A function that handles the recommendation process.
 * - PersonalizedTechniquesInput - The input type for the personalizedTechniquesRecommendations function.
 * - PersonalizedTechniquesOutput - The return type for the personalizedTechniquesRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedTechniquesInputSchema = z.object({
  userProfile: z
    .string()
    .describe("A detailed description of the user's profile, including their learning style, strengths, weaknesses, and any specific challenges they face with ADHD."),
  currentProgress: z
    .string()
    .describe('A summary of the user’s current progress in the course, including completed modules, quiz scores, and areas where they are struggling.'),
});
export type PersonalizedTechniquesInput = z.infer<
  typeof PersonalizedTechniquesInputSchema
>;

const PersonalizedTechniquesOutputSchema = z.object({
  studyTechniques: z
    .string()
    .describe('A list of study techniques tailored to the user profile.'),
  organizationTechniques: z
    .string()
    .describe('A list of organization techniques tailored to the user profile.'),
  focusTechniques: z
    .string()
    .describe('A list of focus techniques tailored to the user profile.'),
});
export type PersonalizedTechniquesOutput = z.infer<
  typeof PersonalizedTechniquesOutputSchema
>;

export async function personalizedTechniquesRecommendations(
  input: PersonalizedTechniquesInput
): Promise<PersonalizedTechniquesOutput> {
  return personalizedTechniquesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTechniquesPrompt',
  input: {schema: PersonalizedTechniquesInputSchema},
  output: {schema: PersonalizedTechniquesOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized recommendations for study, organization, and focus techniques to users with ADHD.

  Based on the user's profile and current progress, suggest specific techniques that can help them better manage their ADHD symptoms and improve their learning outcomes.

  User Profile: {{{userProfile}}}
  Current Progress: {{{currentProgress}}}

  Consider the user's learning style, strengths, weaknesses, and any specific challenges they face with ADHD when making your recommendations.

  Provide clear and actionable advice that the user can easily implement in their daily life.

  Format your output as a JSON object with the following keys:
  - studyTechniques: A list of study techniques tailored to the user profile.
  - organizationTechniques: A list of organization techniques tailored to the user profile.
  - focusTechniques: A list of focus techniques tailored to the user profile.`,
});

const personalizedTechniquesFlow = ai.defineFlow(
  {
    name: 'personalizedTechniquesFlow',
    inputSchema: PersonalizedTechniquesInputSchema,
    outputSchema: PersonalizedTechniquesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
