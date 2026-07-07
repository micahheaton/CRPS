import { useState } from "react";
import { useGetModerationQueue, getGetModerationQueueQueryKey, useModerateWhisper, useModerateContribution } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  const { data: queue, refetch, isError, isLoading } = useGetModerationQueue({
    query: {
      queryKey: getGetModerationQueueQueryKey(),
      enabled: isAuthenticated,
      retry: false
    },
    request: {
      headers: { "x-admin-password": password }
    }
  });

  const moderateWhisper = useModerateWhisper({ request: { headers: { "x-admin-password": password } } });
  const moderateContribution = useModerateContribution({ request: { headers: { "x-admin-password": password } } });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setIsAuthenticated(true);
    // The query will run since enabled is now true.
    // If it fails, isError will become true and we can handle it.
  };

  const handleWhisper = (id: number, decision: "approve" | "dismiss") => {
    moderateWhisper.mutate({ id, data: { decision } }, {
      onSuccess: () => {
        toast({ title: `Whisper ${decision}d` });
        refetch();
      },
      onError: () => toast({ title: "Error", variant: "destructive" })
    });
  };

  const handleContribution = (id: number, decision: "reviewed" | "dismiss") => {
    moderateContribution.mutate({ id, data: { decision } }, {
      onSuccess: () => {
        toast({ title: `Contribution ${decision}` });
        refetch();
      },
      onError: () => toast({ title: "Error", variant: "destructive" })
    });
  };

  if (!isAuthenticated || isError) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md space-y-8 bg-secondary/30 p-8 rounded-xl border border-border">
          <div className="text-center">
            <h1 className="text-3xl font-serif">The Desk</h1>
            <p className="text-foreground/70 mt-2">Moderation queue access</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              aria-label="Admin password"
              placeholder="Admin password" 
              className="w-full px-4 py-3 rounded-md border border-border bg-background text-center"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (isError) setIsAuthenticated(false);
              }}
            />
            {isError && <p className="text-destructive text-sm text-center">Invalid password</p>}
            <Button type="submit" className="w-full">Unlock</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-serif">The Desk</h1>
        <Button variant="outline" onClick={() => setIsAuthenticated(false)}>Lock</Button>
      </div>

      {isLoading ? (
        <p className="text-foreground/70">Loading queue...</p>
      ) : (
        <div className="space-y-16">
          <section>
            <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
              Whispers 
              <span className="bg-primary/20 text-primary text-sm px-3 py-1 rounded-full">{queue?.whispers.length || 0}</span>
            </h2>
            {queue?.whispers.length === 0 ? (
              <p className="text-foreground/50 italic">Queue is empty</p>
            ) : (
              <div className="grid gap-4">
                {queue?.whispers.map(w => (
                  <div key={w.id} className="p-6 bg-secondary/30 rounded-lg border border-border flex flex-col sm:flex-row justify-between gap-6">
                    <div>
                      <p className="font-handwriting text-2xl mb-2">"{w.message}"</p>
                      <p className="text-sm text-foreground/60">
                        {w.firstName || "Anonymous"} • {new Date(w.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex sm:flex-col gap-2 shrink-0">
                      <Button size="sm" onClick={() => handleWhisper(w.id, "approve")} className="bg-primary hover:bg-primary/90 text-primary-foreground">Approve</Button>
                      <Button size="sm" variant="destructive" onClick={() => handleWhisper(w.id, "dismiss")}>Dismiss</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
              Contributions
              <span className="bg-primary/20 text-primary text-sm px-3 py-1 rounded-full">{queue?.contributions.length || 0}</span>
            </h2>
            {queue?.contributions.length === 0 ? (
              <p className="text-foreground/50 italic">Queue is empty</p>
            ) : (
              <div className="grid gap-4">
                {queue?.contributions.map(c => (
                  <div key={c.id} className="p-6 bg-secondary/30 rounded-lg border border-border flex flex-col sm:flex-row justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs uppercase font-bold tracking-wider px-2 py-1 bg-background rounded border border-border">
                          {c.kind}
                        </span>
                        <span className="text-sm text-foreground/60">{c.name || "Anonymous"} {c.email ? `(${c.email})` : ""}</span>
                      </div>
                      <p className="whitespace-pre-wrap">{c.message}</p>
                    </div>
                    <div className="flex sm:flex-col gap-2 shrink-0">
                      <Button size="sm" onClick={() => handleContribution(c.id, "reviewed")} className="bg-primary text-white">Mark Reviewed</Button>
                      <Button size="sm" variant="destructive" onClick={() => handleContribution(c.id, "dismiss")}>Dismiss</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
