import { useState } from "react";
import { useCreateSignup } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export default function Veneto() {
  const [email, setEmail] = useState("");
  const signupMutation = useCreateSignup();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    signupMutation.mutate({ data: { email, interest: "veneto" } }, {
      onSuccess: () => {
        toast({ title: "Subscribed", description: "We'll let you know when the guide is ready." });
        setEmail("");
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl text-center">
      <h1 className="text-4xl md:text-6xl font-serif mb-6">While You Heal</h1>
      <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-12">
        An accessibility-first guide to Vicenza, Verona, and Venice. Every entry rated by energy cost and wheelchair access.
      </p>

      <div className="bg-secondary/30 p-8 md:p-12 rounded-xl border border-border max-w-xl mx-auto">
        <h2 className="text-2xl font-serif mb-6">We are writing this from Vicenza.</h2>
        <p className="text-foreground/80 mb-8">Sign up to know when it lands.</p>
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
            {signupMutation.isPending ? "Subscribing..." : "Notify me"}
          </Button>
        </form>
      </div>
    </div>
  );
}
