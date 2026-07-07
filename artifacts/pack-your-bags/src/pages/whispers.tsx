import { useListWhispers, useSubmitWhisper } from "@workspace/api-client-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export default function Whispers() {
  const { data: whispers, isLoading } = useListWhispers();
  const submitMutation = useSubmitWhisper();
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [firstName, setFirstName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    submitMutation.mutate({ data: { message, firstName: firstName || null } }, {
      onSuccess: () => {
        toast({ title: "Whisper submitted", description: "It will appear after review." });
        setMessage("");
        setFirstName("");
      },
      onError: () => {
        toast({ title: "Error", description: "Could not submit whisper.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Whispers.</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          A wall of voices. Moderated with care, so this stays a safe place.
        </p>
      </div>
      
      {/* Crisis Banner */}
      <div className="bg-deep-bg text-deep-fg p-6 rounded-lg mb-12 shadow-sm border border-border/50 text-center">
        <p className="font-bold text-lg mb-2">If you are in crisis, you are not alone.</p>
        <p className="text-sm opacity-90">
          US: Call or text <a href="tel:988" className="text-primary hover:underline font-bold">988</a> | 
          International: <a href="https://iasp.info" target="_blank" rel="noreferrer" className="text-primary hover:underline font-bold">iasp.info</a>
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {isLoading ? (
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-4 py-1">
                <div className="h-20 bg-secondary rounded"></div>
                <div className="h-20 bg-secondary rounded"></div>
              </div>
            </div>
          ) : whispers && whispers.length > 0 ? (
            whispers.map((w) => (
              <div key={w.id} className="p-6 bg-secondary/50 rounded-lg border border-border">
                <p className="font-handwriting text-3xl leading-relaxed">
                  "{w.message}"
                </p>
                {w.firstName && <p className="text-sm mt-4 text-foreground/60">- {w.firstName}</p>}
              </div>
            ))
          ) : (
            <div className="p-12 text-center border border-dashed border-border rounded-lg">
              <p className="text-foreground/60 font-handwriting text-2xl">The wall is quiet. Add your whisper.</p>
            </div>
          )}
        </div>
        
        <div>
          <div className="bg-background border border-border p-6 rounded-lg sticky top-24 shadow-sm">
            <h3 className="font-serif text-2xl mb-6">Share Yours</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="whisper-first-name" className="block text-sm font-medium mb-1">First Name (optional)</label>
                <input 
                  id="whisper-first-name"
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-border rounded-md px-3 py-2 bg-transparent"
                  maxLength={40}
                />
              </div>
              <div>
                <label htmlFor="whisper-message" className="block text-sm font-medium mb-1">Message (max 280)</label>
                <textarea 
                  id="whisper-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-border rounded-md px-3 py-2 h-32 bg-transparent resize-none font-handwriting text-2xl"
                  required
                  maxLength={280}
                  placeholder="It gets heavy."
                />
              </div>
              <Button type="submit" disabled={submitMutation.isPending} className="w-full bg-primary text-white hover:bg-primary/90">
                {submitMutation.isPending ? "Submitting..." : "Submit Whisper"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
