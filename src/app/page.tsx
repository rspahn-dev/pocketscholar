import Image from 'next/image';
import { TopicForm } from '@/components/scholar/TopicForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { StreamSection } from '@/components/scholar/StreamSection';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <div className="flex-1 flex flex-col">
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container px-4 md:px-6 flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mb-4 text-shadow-lg">
            PocketScholar
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl text-primary-foreground/90">
            Your personal AI tutor. Master any topic with concise, AI-generated lessons.
          </p>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 -mt-24 z-10">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <TopicForm />
          </div>
        </div>
      </section>

      <section className="w-full pb-12 md:pb-24 lg:pb-32">
        <div className="container px-4 md:px-6">
            <StreamSection />
        </div>
      </section>
    </div>
  );
}
