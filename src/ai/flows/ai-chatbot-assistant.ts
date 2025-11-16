'use server';

/**
 * @fileOverview An AI chatbot assistant that answers questions about ADHD and suggests personalized content.
 *
 * - aiChatbotAssistant - A function that handles the chatbot interaction.
 * - AIChatbotAssistantInput - The input type for the aiChatbotAssistant function.
 * - AIChatbotAssistantOutput - The return type for the aiChatbotAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotAssistantInputSchema = z.object({
  query: z.string().describe('The user query about ADHD.'),
  studentProgress: z.string().optional().describe('The student\'s progress in the course.'),
});
export type AIChatbotAssistantInput = z.infer<typeof AIChatbotAssistantInputSchema>;

const AIChatbotAssistantOutputSchema = z.object({
  response: z.string().describe('The response from the AI chatbot.'),
  suggestedContent: z.string().optional().describe('Suggested content based on the student\'s progress.'),
});
export type AIChatbotAssistantOutput = z.infer<typeof AIChatbotAssistantOutputSchema>;

export async function aiChatbotAssistant(input: AIChatbotAssistantInput): Promise<AIChatbotAssistantOutput> {
  return aiChatbotAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotAssistantPrompt',
  input: {schema: AIChatbotAssistantInputSchema},
  output: {schema: AIChatbotAssistantOutputSchema},
  prompt: `You are an AI chatbot assistant for the BSM TDAH Academy app. Your purpose is to answer questions about ADHD and suggest personalized content based on the student\'s progress.

  {% if studentProgress %}
  The student\'s progress is: {{{studentProgress}}}
  {% endif %}

  Answer the following question: {{{query}}}

  {% if studentProgress %}
  Based on the student\'s progress, suggest some relevant content from the course.
  {% endif %}
  `,
});

const aiChatbotAssistantFlow = ai.defineFlow(
  {
    name: 'aiChatbotAssistantFlow',
    inputSchema: AIChatbotAssistantInputSchema,
    outputSchema: AIChatbotAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
