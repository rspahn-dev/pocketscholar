'use server';

/**
 * @fileOverview Answers follow-up questions about a given topic.
 *
 * - askScholarAi - A function that answers a user's question about a topic.
 * - AskScholarAiInput - The input type for the askScholarAi function.
 * - AskScholarAiOutput - The return type for the askScholarAi function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskScholarAiInputSchema = z.object({
  topic: z.string().describe('The topic the user is currently learning about.'),
  question: z.string().describe('The user\'s follow-up question.'),
});
export type AskScholarAiInput = z.infer<typeof AskScholarAiInputSchema>;

const AskScholarAiOutputSchema = z.object({
  answer: z.string().describe('A concise and helpful answer to the user\'s question.'),
});
export type AskScholarAiOutput = z.infer<typeof AskScholarAiOutputSchema>;

export async function askScholarAi(input: AskScholarAiInput): Promise<AskScholarAiOutput> {
  return askScholarAiFlow(input);
}

const askScholarAiPrompt = ai.definePrompt({
  name: 'askScholarAiPrompt',
  input: {schema: AskScholarAiInputSchema},
  output: {schema: AskScholarAiOutputSchema},
  prompt: `You are an expert AI assistant named Scholar AI. A user is currently learning about the topic: "{{topic}}".

  They have a follow-up question. Your goal is to provide a concise, helpful, and accurate answer to their question.

  User's Question:
  "{{question}}"

  Provide your answer in a clear and easy-to-understand manner.
  `,
});

const askScholarAiFlow = ai.defineFlow(
  {
    name: 'askScholarAiFlow',
    inputSchema: AskScholarAiInputSchema,
    outputSchema: AskScholarAiOutputSchema,
  },
  async input => {
    const {output} = await askScholarAiPrompt(input);
    return output!;
  }
);
