import { generateLessonFromTopic } from '@/ai/flows/generate-lesson-from-topic';
import { suggestNextTopics } from '@/ai/flows/suggest-next-topics';
import { LessonDisplay } from '@/components/scholar/LessonDisplay';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

interface LearnPageProps {
  params: {
    topic: string;
  };
}

export default async function LearnPage({ params }: LearnPageProps) {
  const topic = decodeURIComponent(params.topic);

  try {
    const [lesson, suggestions] = await Promise.all([
      generateLessonFromTopic({ topic }),
      suggestNextTopics({ topic }),
    ]);

    return (
      <LessonDisplay
        topic={topic}
        lesson={lesson}
        suggestions={suggestions.suggestions}
      />
    );
  } catch (error) {
    console.error('Failed to generate lesson:', error);
    return (
      <div className="container max-w-2xl py-12">
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Generation Failed</AlertTitle>
          <AlertDescription>
            There was an error generating the lesson for &quot;{topic}&quot;. Please try another topic or check back later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }
}

export async function generateMetadata({ params }: LearnPageProps) {
  const topic = decodeURIComponent(params.topic);
  return {
    title: `${topic} | PocketScholar`,
  };
}
