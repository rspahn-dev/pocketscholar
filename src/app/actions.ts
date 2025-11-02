'use server';

import { enableVoiceNarration } from '@/ai/flows/enable-voice-narration';
import { askScholarAi } from '@/ai/flows/ask-scholar-ai';

export async function getNarrationAction(text: string) {
  try {
    const result = await enableVoiceNarration({ text });
    return { audioDataUri: result.audioDataUri };
  } catch (error) {
    console.error('Error generating narration:', error);
    return { error: 'Failed to generate narration.' };
  }
}

export async function askScholarAiAction(topic: string, question: string) {
  try {
    const result = await askScholarAi({ topic, question });
    return { answer: result.answer };
  } catch (error) {
    console.error('Error getting answer from Scholar AI:', error);
    return { error: 'Failed to get an answer.' };
  }
}
