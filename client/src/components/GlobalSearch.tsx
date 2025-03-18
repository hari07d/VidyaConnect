import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Calendar,
  Bookmark,
  Users,
  Search,
  Loader2,
  Calendar as EventIcon
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useToast } from "@/hooks/use-toast";

type SearchResult = {
  id: number;
  title?: string;
  name?: string;
  description: string;
  type: 'schedule' | 'program' | 'activity' | 'event';
  url: string;
};

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const { data: results = [], isLoading } = useQuery<SearchResult[]>({
    queryKey: ["/api/search", search],
    queryFn: async () => {
      if (!search) return [];
      const res = await fetch(`/api/search?query=${encodeURIComponent(search)}`);
      if (!res.ok) throw new Error("Search failed");
      return res.json();
    },
    enabled: search.length > 0,
  });

  const getIcon = (type: SearchResult["type"]) => {
    switch (type) {
      case "schedule":
        return Calendar;
      case "program":
        return Bookmark;
      case "activity":
        return Users;
      case "event":
        return EventIcon;
      default:
        return Search;
    }
  };

  const handleSelect = (result: SearchResult) => {
    setOpen(false);
    setLocation(result.url);
  };

  return (
    <>
      <button
        className="flex items-center w-full max-w-sm gap-3 px-4 py-2 text-sm border rounded-lg text-muted-foreground"
        onClick={() => setOpen(true)}
      >
        <Search className="w-4 h-4" />
        <span className="flex-1 text-left">Search temple resources...</span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search temple resources..."
          value={search}
          onValueChange={setSearch}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {isLoading ? (
            <div className="py-6 text-center">
              <Loader2 className="w-6 h-6 mx-auto animate-spin" />
            </div>
          ) : (
            results.length > 0 && (
              <>
                {["schedule", "program", "activity", "event"].map((type) => {
                  const typeResults = results.filter((r) => r.type === type);
                  if (typeResults.length === 0) return null;

                  return (
                    <CommandGroup
                      key={type}
                      heading={type.charAt(0).toUpperCase() + type.slice(1) + "s"}
                    >
                      {typeResults.map((result) => {
                        const Icon = getIcon(result.type);
                        return (
                          <CommandItem
                            key={`${result.type}-${result.id}`}
                            onSelect={() => handleSelect(result)}
                          >
                            <Icon className="w-4 h-4 mr-2" />
                            <div>
                              <div className="font-medium">
                                {result.title || result.name}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {result.description}
                              </div>
                            </div>
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  );
                })}
              </>
            )
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}