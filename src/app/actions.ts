'use server';

import { enableVoiceNarration } from '@/ai/flows/enable-voice-narration';

export async function getNarrationAction(text: string) {
  try {
    const result = await enableVoiceNarration({ text });
    return { audioDataUri: result.audioDataUri };
  } catch (error) {
    console.error('Error generating narration:', error);
    return { error: 'Failed to generate narration.' };
  }
}
