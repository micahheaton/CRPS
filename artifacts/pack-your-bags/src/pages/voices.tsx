import { useState } from "react";
import { Link } from "wouter";
import { useCreateSignup } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export default function Voices({ tab = "reviews" }: { tab?: "reviews" | "stories" | "videos" }) {
  const [email, setEmail] = useState("");
  const signupMutation = useCreateSignup();
  const { toast } = useToast();

  const handleSignup = (e: React.FormEvent, interest: "stories" | "videos") => {
    e.preventDefault();
    if (!email) return;
    signupMutation.mutate({ data: { email, interest } }, {
      onSuccess: () => {
        toast({ title: "Subscribed", description: "We'll let you know when this launches." });
        setEmail("");
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">Voices</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          Reviews, stories, and videos from the community.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-12">
        <Link href="/voices" className={`px-6 py-2 rounded-full font-medium transition-colors ${tab === "reviews" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
          Reviews
        </Link>
        <Link href="/voices/stories" className={`px-6 py-2 rounded-full font-medium transition-colors ${tab === "stories" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
          Stories
        </Link>
        <Link href="/voices/videos" className={`px-6 py-2 rounded-full font-medium transition-colors ${tab === "videos" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
          Videos
        </Link>
      </div>

      {tab === "reviews" && (
        <div className="space-y-8">
          <div className="p-8 bg-secondary/50 rounded-xl border border-border">
            <p className="text-2xl font-serif mb-6">
              "It started with Diego Gonzalez picking us up at the airport."
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Trustpilot reviewer</span>
              <a href="https://www.trustpilot.com/review/crps-treatment.com" target="_blank" rel="noreferrer" className="text-primary hover:underline">
                Read on Trustpilot
              </a>
            </div>
            <div className="mt-4 flex gap-2">
              <span className="px-2 py-1 bg-background rounded text-xs">arrival</span>
              <span className="px-2 py-1 bg-background rounded text-xs">care team</span>
            </div>
          </div>

          <div className="p-12 text-center border border-dashed border-border rounded-xl">
            <p className="text-xl text-foreground/70">More voices being gathered.</p>
          </div>
        </div>
      )}

      {tab === "stories" && (
        <div className="text-center bg-secondary/30 p-12 rounded-xl border border-border">
          <h2 className="text-3xl font-serif mb-4">Patient Stories</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-xl mx-auto">
            Beyond our family's story. We are curating true accounts from others who have walked this path. Sign up to read them when they launch.
          </p>
          <form onSubmit={(e) => handleSignup(e, "stories")} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              aria-label="Email address for patient stories updates"
              placeholder="Your email address" 
              className="flex-1 px-4 py-3 rounded-md border border-border bg-background"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" disabled={signupMutation.isPending} className="bg-primary text-primary-foreground px-8 h-12">
              Notify Me
            </Button>
          </form>
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-foreground/70">Have a story to share?</p>
            <Link href="/contribute" className="inline-block mt-2 font-medium text-primary hover:underline">
              Submit your story
            </Link>
          </div>
        </div>
      )}

      {tab === "videos" && (
        <div className="text-center bg-secondary/30 p-12 rounded-xl border border-border">
          <h2 className="text-3xl font-serif mb-4">Video Library</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-xl mx-auto">
            Curating the ones worth your time. Sign up to know when it lands.
          </p>
          <form onSubmit={(e) => handleSignup(e, "videos")} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              aria-label="Email address for video library updates"
              placeholder="Your email address" 
              className="flex-1 px-4 py-3 rounded-md border border-border bg-background"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" disabled={signupMutation.isPending} className="bg-primary text-primary-foreground px-8 h-12">
              Notify Me
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
