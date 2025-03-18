import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTempleTheme } from "@/hooks/use-temple-theme";
import { Palette } from "lucide-react";

export function ThemeSwitcher() {
  const { currentTheme, setCurrentTheme, themes } = useTempleTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="h-8 w-8">
          <Palette className="h-4 w-4" />
          <span className="sr-only">Switch theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {Object.values(themes).map((theme) => (
          <DropdownMenuItem
            key={theme.name}
            onClick={() => setCurrentTheme(theme)}
            className={`flex items-center gap-2 ${
              currentTheme.name === theme.name ? "bg-accent" : ""
            }`}
          >
            <div
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: theme.primary }}
            />
            {theme.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
