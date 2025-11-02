'use client';

import { Volume2, Loader2, Play } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { getNarrationAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface VoiceNarrationButtonProps {
  textToNarrate: string;
}

export function VoiceNarrationButton({ textToNarrate }: VoiceNarrationButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const handlePlay = async () => {
    if (audioUrl) {
      audioRef.current?.play();
      return;
    }

    setIsLoading(true);
    const result = await getNarrationAction(textToNarrate);
    setIsLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Narration Error',
        description: result.error,
      });
    } else if (result.audioDataUri) {
      setAudioUrl(result.audioDataUri);
    }
  };

  useEffect(() => {
    if (audioUrl && audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.play();
    }
  }, [audioUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const onPlay = () => setIsPlaying(true);
      const onPause = () => setIsPlaying(false);
      const onEnded = () => setIsPlaying(false);

      audio.addEventListener('play', onPlay);
      audio.addEventListener('pause', onPause);
      audio.addEventListener('ended', onEnded);

      return () => {
        audio.removeEventListener('play', onPlay);
        audio.removeEventListener('pause', onPause);
        audio.removeEventListener('ended', onEnded);
      };
    }
  }, [audioRef.current]);

  return (
    <>
      <Button onClick={handlePlay} variant="outline" size="sm" disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : isPlaying ? (
          <Volume2 className="mr-2 h-4 w-4" />
        ) : (
          <Play className="mr-2 h-4 w-4" />
        )}
        {isPlaying ? 'Playing...' : 'Listen'}
      </Button>
      <audio ref={audioRef} className="hidden" />
    </>
  );
}
