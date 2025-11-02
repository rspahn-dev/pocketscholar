'use server';

/**
 * @fileOverview Provides topic suggestions based on semantic linking. Uses an embedding model
 * to determine topic similarity.
 *
 * - suggestNextTopics - A function that suggests related topics based on the given topic.
 * - SuggestNextTopicsInput - The input type for the suggestNextTopics function.
 * - SuggestNextTopicsOutput - The return type for the suggestNextTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNextTopicsInputSchema = z.object({
  topic: z.string().describe('The topic for which to suggest related topics.'),
  numSuggestions: z
    .number()
    .default(3)
    .describe('The number of related topics to suggest.'),
});
export type SuggestNextTopicsInput = z.infer<typeof SuggestNextTopicsInputSchema>;

const SuggestNextTopicsOutputSchema = z.object({
  suggestions: z.array(
    z.string().describe('A list of suggested topics related to the input topic.')
  ),
});
export type SuggestNextTopicsOutput = z.infer<typeof SuggestNextTopicsOutputSchema>;

export async function suggestNextTopics(input: SuggestNextTopicsInput): Promise<SuggestNextTopicsOutput> {
  return suggestNextTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextTopicsPrompt',
  input: {schema: SuggestNextTopicsInputSchema},
  output: {schema: SuggestNextTopicsOutputSchema},
  prompt: `Suggest {{numSuggestions}} related topics to "{{topic}}".

Output the topics as a list. For example:

Suggestions:
- Topic 1
- Topic 2
- Topic 3`,
});

const suggestNextTopicsFlow = ai.defineFlow(
  {
    name: 'suggestNextTopicsFlow',
    inputSchema: SuggestNextTopicsInputSchema,
    outputSchema: SuggestNextTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
