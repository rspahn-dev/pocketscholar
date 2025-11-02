'use server';

/**
 * @fileOverview Generates a lesson from a given topic.
 *
 * - generateLessonFromTopic - A function that generates a lesson from a topic.
 * - GenerateLessonFromTopicInput - The input type for the generateLessonFromTopic function.
 * - GenerateLessonFromTopicOutput - The return type for the generateLessonFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLessonFromTopicInputSchema = z.object({
  topic: z.string().describe('The topic to generate a lesson for.'),
});
export type GenerateLessonFromTopicInput = z.infer<typeof GenerateLessonFromTopicInputSchema>;

const GenerateLessonFromTopicOutputSchema = z.object({
  explainer: z.string().describe('A concise 5-minute explainer of the topic.'),
  keyTakeaways: z.array(z.string()).describe('Key takeaways from the explainer.'),
  flashcards: z.array(z.object({question: z.string(), answer: z.string()})).describe('Flashcards for the topic.'),
  quiz: z.array(z.object({question: z.string(), answer: z.string()})).describe('A quiz to test knowledge of the topic.'),
  references: z.array(z.object({
    title: z.string().describe('The title of the reference source.'),
    url: z.string().url().describe('The URL to the reference source.')
  })).describe('A list of references for further reading from sources like Wikipedia, Britannica, or arXiv.'),
});
export type GenerateLessonFromTopicOutput = z.infer<typeof GenerateLessonFromTopicOutputSchema>;

export async function generateLessonFromTopic(input: GenerateLessonFromTopicInput): Promise<GenerateLessonFromTopicOutput> {
  return generateLessonFromTopicFlow(input);
}

const generateLessonFromTopicPrompt = ai.definePrompt({
  name: 'generateLessonFromTopicPrompt',
  input: {schema: GenerateLessonFromTopicInputSchema},
  output: {schema: GenerateLessonFromTopicOutputSchema},
  prompt: `You are an AI assistant designed to generate concise lessons on various topics.

  Your goal is to provide a 5-minute explainer, key takeaways, flashcards, a quiz, and a list of references for the given topic.

  Topic: {{{topic}}}

  Format your response as a JSON object with the following structure:
  {
    "explainer": "...",
    "keyTakeaways": ["...", "...", ...],
    "flashcards": [{
      "question": "...",
      "answer": "..."
    }, ...],
    "quiz": [{
      "question": "...",
      "answer": "..."
    }, ...],
    "references": [{
      "title": "...",
      "url": "..."
    }, ...]
  }
  `,
});

const generateLessonFromTopicFlow = ai.defineFlow(
  {
    name: 'generateLessonFromTopicFlow',
    inputSchema: GenerateLessonFromTopicInputSchema,
    outputSchema: GenerateLessonFromTopicOutputSchema,
  },
  async input => {
    const {output} = await generateLessonFromTopicPrompt(input);
    return output!;
  }
);
