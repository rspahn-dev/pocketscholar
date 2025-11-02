import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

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
        {quiz.map((item, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-left hover:no-underline font-semibold">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="prose dark:prose-invert">
              <p className="font-medium text-accent">Answer:</p>
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
