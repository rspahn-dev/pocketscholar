import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Flashcard } from './Flashcard';

interface FlashcardCarouselProps {
  flashcards: {
    question: string;
    answer: string;
  }[];
}

export function FlashcardCarousel({ flashcards }: FlashcardCarouselProps) {
  if (!flashcards || flashcards.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-headline font-bold text-primary">Flashcards</h2>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full max-w-sm mx-auto md:max-w-md lg:max-w-lg"
      >
        <CarouselContent>
          {flashcards.map((card, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
              <div className="p-1 h-64">
                <Flashcard question={card.question} answer={card.answer} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
