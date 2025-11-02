'use server';

import { config } from 'dotenv';
config();

import '@/ai/flows/generate-lesson-from-topic.ts';
import '@/ai/flows/enable-voice-narration.ts';
import '@/ai/flows/ask-scholar-ai.ts';
import '@/ai/flows/suggest-next-topics.ts';
