import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function ListenButton({ text }: { text?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setIsSupported(false);
    }
  }, []);

  const handlePlayPause = () => {
    if (!isSupported) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      // Find the main content text if not provided
      let textToRead = text;
      if (!textToRead) {
        const article = document.querySelector('article') || document.querySelector('.prose');
        textToRead = article ? article.textContent || '' : '';
      }

      if (!textToRead) return;

      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  if (!isSupported) return null;

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handlePlayPause}
      className="flex items-center gap-2 mb-6 border-primary/20 text-primary hover:bg-primary/5"
    >
      {isPlaying ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="4" width="4" height="16" fill="currentColor" />
            <rect x="14" y="4" width="4" height="16" fill="currentColor" />
          </svg>
          Stop Listening
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
          </svg>
          Listen to this page
        </>
      )}
    </Button>
  );
}
