import { VoiceNarrationButton } from './VoiceNarrationButton';

interface ExplainerSectionProps {
  explainer: string;
}

export function ExplainerSection({ explainer }: ExplainerSectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-headline font-bold text-primary">5-Minute Explainer</h2>
        <VoiceNarrationButton textToNarrate={explainer} />
      </div>
      <div
        className="prose prose-lg dark:prose-invert max-w-none text-foreground/90"
        dangerouslySetInnerHTML={{ __html: explainer.replace(/\n/g, '<br />') }}
      />
    </div>
  );
}
