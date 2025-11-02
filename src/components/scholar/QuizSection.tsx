import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { marked } from 'marked';

interface QuizSectionProps {
  quiz: {
    question: string;
    answer: string;
  }[];
}

export function QuizSection({ quiz }: QuizSectionProps) {
  if (!quiz || quiz.length === 0) {
    return null;
  }
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-headline font-bold text-primary">Test Your Knowledge</h2>
      <Accordion type="single" collapsible className="w-full">
        {quiz.map((item, index) => {
          const questionHtml = marked.parse(item.question);
          const answerHtml = marked.parse(item.answer);
          return (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left hover:no-underline font-semibold text-start">
                <div
                  className="prose dark:prose-invert max-w-full text-left"
                  dangerouslySetInnerHTML={{ __html: questionHtml as string }}
                />
              </AccordionTrigger>
              <AccordionContent className="prose dark:prose-invert">
                <p className="font-medium text-accent">Answer:</p>
                <div dangerouslySetInnerHTML={{ __html: answerHtml as string }} />
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
