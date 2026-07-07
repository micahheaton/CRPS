import { useState } from "react";
import { useCreateSignup } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export default function Book() {
  const [email, setEmail] = useState("");
  const signupMutation = useCreateSignup();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    signupMutation.mutate({ data: { email, interest: "book" } }, {
      onSuccess: () => {
        toast({ title: "Subscribed", description: "You will receive the free PDF when it launches." });
        setEmail("");
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl text-center">
      <h1 className="text-4xl md:text-6xl font-serif mb-6">The Book</h1>
      <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-12">
        The complete, unvarnished story of 15 years with CRPS, the decline, the treatment in Italy, and the proof. Coming soon as a free PDF.
      </p>

      <div className="bg-secondary/30 p-8 md:p-12 rounded-xl border border-border max-w-xl mx-auto">
        <h2 className="text-2xl font-serif mb-6">Get the book when it drops</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="email" 
            aria-label="Email address"
            placeholder="Your email address" 
            className="w-full px-4 py-3 rounded-md border border-border bg-background"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button type="submit" disabled={signupMutation.isPending} className="bg-primary text-primary-foreground h-12 w-full">
            {signupMutation.isPending ? "Subscribing..." : "Send it to me"}
          </Button>
        </form>
        <p className="text-xs text-foreground/50 mt-6">
          We will never share your list. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
