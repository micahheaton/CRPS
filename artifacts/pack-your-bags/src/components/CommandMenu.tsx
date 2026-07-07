import * as React from "react";
import { Link, useLocation } from "wouter";
import { Command } from "cmdk";
import { Search } from "lucide-react";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const [, setLocation] = useLocation();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
      if (e.key === "/") {
        // Only if we aren't typing in an input
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          e.preventDefault();
          setOpen((open) => !open);
        }
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0" onClick={() => setOpen(false)} />
      <div className="relative z-50 w-full max-w-lg bg-background border border-border shadow-2xl rounded-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <Command className="flex flex-col w-full h-full text-foreground bg-transparent" loop>
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 h-5 w-5 shrink-0 opacity-50" />
            <Command.Input 
              autoFocus 
              placeholder="Search the compendium..." 
              className="flex h-14 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
            <button onClick={() => setOpen(false)} className="text-xs bg-muted px-2 py-1 rounded border border-border text-muted-foreground">ESC</button>
          </div>
          <Command.List className="max-h-[300px] overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-sm">No results found.</Command.Empty>
            
            <Command.Group heading="Start Here" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/start-here'))}>
                Start Here (The Quiet Path)
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/story'))}>
                Whitley's Story
              </Command.Item>
            </Command.Group>
            
            <Command.Group heading="The Library" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/library/research'))}>
                Plain Language Library (Research)
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/library/crps-101'))}>
                CRPS 101
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/library/pnes-101'))}>
                PNES 101
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Get Help" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/get-help'))}>
                Find Care & Questions
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/get-help/italy-pathway'))}>
                The Italy Pathway
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent text-destructive" onSelect={() => runCommand(() => setLocation('/get-help/crisis'))}>
                Crisis Resources
              </Command.Item>
            </Command.Group>
            
            <Command.Group heading="Voices & Community" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/whispers'))}>
                Whispers
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/voices'))}>
                Reviews & Stories
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/contribute'))}>
                Contribute Your Story
              </Command.Item>
            </Command.Group>
            
            <Command.Group heading="Toolkits & Evidence" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/toolkits'))}>
                Toolkits (Fundraising, Travel, Caregiver)
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/story/chart'))}>
                The Chart (Evidence)
              </Command.Item>
              <Command.Item className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-3 text-sm outline-none aria-selected:bg-accent/10 aria-selected:text-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50" onSelect={() => runCommand(() => setLocation('/atlas'))}>
                Global Atlas
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
