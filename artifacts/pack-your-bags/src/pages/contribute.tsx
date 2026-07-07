import { useState } from "react";
import { useCreateContribution } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export default function Contribute() {
  const [kind, setKind] = useState<"story" | "resource">("story");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const submitMutation = useCreateContribution();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    submitMutation.mutate({ 
      data: { 
        kind, 
        name: name || null, 
        email: email || null, 
        message 
      } 
    }, {
      onSuccess: () => {
        toast({ title: "Submitted", description: "Thank you. Your submission is in the moderation queue." });
        setName("");
        setEmail("");
        setMessage("");
      },
      onError: () => {
        toast({ title: "Error", description: "Could not submit. Please try again.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">Contribute</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          Share your story or suggest a resource. Everything is reviewed by a human before publishing.
        </p>
      </div>

      <div className="bg-secondary/30 p-8 rounded-xl border border-border">
        <div className="flex justify-center gap-4 mb-8">
          <button 
            type="button"
            onClick={() => setKind("story")}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${kind === "story" ? "bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-secondary"}`}
          >
            Submit a Story
          </button>
          <button 
            type="button"
            onClick={() => setKind("resource")}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${kind === "resource" ? "bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-secondary"}`}
          >
            Suggest a Resource
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contribute-name" className="block text-sm font-medium mb-2">Name (optional)</label>
              <input 
                id="contribute-name"
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-border bg-background"
                maxLength={80}
              />
            </div>
            <div>
              <label htmlFor="contribute-email" className="block text-sm font-medium mb-2">Email (optional)</label>
              <input 
                id="contribute-email"
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-border bg-background"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="contribute-message" className="block text-sm font-medium mb-2">
              {kind === "story" ? "Your Story" : "Resource Details"}
            </label>
            <textarea 
              id="contribute-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-md border border-border bg-background min-h-[200px] resize-y"
              required
              maxLength={5000}
              placeholder={kind === "story" ? "Tell us what happened..." : "Paste the link and tell us why it belongs in the Library..."}
            />
          </div>
          
          <Button type="submit" disabled={submitMutation.isPending} className="w-full bg-primary text-primary-foreground h-14 text-lg font-medium">
            {submitMutation.isPending ? "Submitting..." : "Submit to Moderation"}
          </Button>
        </form>
      </div>
    </div>
  );
}
