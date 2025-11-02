'use server';
/**
 * @fileOverview Implements voice narration for lessons using text-to-speech.
 *
 * - enableVoiceNarration - A function that converts lesson text to speech.
 * - EnableVoiceNarrationInput - The input type for the enableVoiceNarration function.
 * - EnableVoiceNarrationOutput - The return type for the enableVoiceNarration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const EnableVoiceNarrationInputSchema = z.object({
  text: z.string().describe('The text content of the lesson to be narrated.'),
});
export type EnableVoiceNarrationInput = z.infer<typeof EnableVoiceNarrationInputSchema>;

const EnableVoiceNarrationOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'The audio data URI in WAV format containing the voice narration of the lesson text.'
    ),
});
export type EnableVoiceNarrationOutput = z.infer<typeof EnableVoiceNarrationOutputSchema>;

export async function enableVoiceNarration(
  input: EnableVoiceNarrationInput
): Promise<EnableVoiceNarrationOutput> {
  return enableVoiceNarrationFlow(input);
}

const enableVoiceNarrationFlow = ai.defineFlow(
  {
    name: 'enableVoiceNarrationFlow',
    inputSchema: EnableVoiceNarrationInputSchema,
    outputSchema: EnableVoiceNarrationOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: input.text,
    });

    if (!media) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const audioDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {audioDataUri};
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
