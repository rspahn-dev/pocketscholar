import { VoiceNarrationButton } from './VoiceNarrationButton';
import { marked } from 'marked';

interface ExplainerSectionProps {
  explainer: string;
}

export function ExplainerSection({ explainer }: ExplainerSectionProps) {
  const htmlContent = marked.parse(explainer);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-headline font-bold text-primary">5-Minute Explainer</h2>
        <VoiceNarrationButton textToNarrate={explainer} />
      </div>
      <div
        className="prose prose-lg dark:prose-invert max-w-none text-foreground/90"
        dangerouslySetInnerHTML={{ __html: htmlContent as string }}
      />
    </div>
  );
}
