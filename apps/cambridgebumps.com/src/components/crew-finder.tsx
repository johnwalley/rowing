import { useState } from "react";
import type { Crew } from "react-bumps-chart";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function CrewFinder({
  crews,
  selected,
  onChange,
}: {
  crews: Crew[];
  selected: string | null;
  onChange: (value: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setFeedback("Crew link copied.");
    } catch {
      setFeedback("Copy the crew link from your address bar.");
    }
  }

  return (
    <div className="mb-3 flex flex-wrap justify-center gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            aria-label={
              selected ? `Find a crew, ${selected} selected` : "Find a crew"
            }
          >
            {selected ?? "Find a crew"}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64 max-w-[90vw] p-0">
          <Command>
            <CommandInput
              placeholder="Search crews…"
              aria-label="Search crews"
            />
            <CommandList>
              <CommandEmpty>No crews found.</CommandEmpty>
              {crews.map((crew) => (
                <CommandItem
                  key={crew.num_name}
                  value={crew.num_name.trim()}
                  keywords={[`${crew.club} ${crew.number}`]}
                  onSelect={() => {
                    onChange(crew.num_name.trim());
                    setFeedback("");
                    setOpen(false);
                  }}
                >
                  {crew.num_name.trim()}
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {selected && (
        <>
          <Button variant="ghost" onClick={copy}>
            Copy crew link
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              onChange(null);
              setFeedback("");
            }}
          >
            Clear crew
          </Button>
        </>
      )}
      <span role="status" className="sr-only">
        {feedback}
      </span>
    </div>
  );
}
