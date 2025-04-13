import { useLanguageTransition } from './LanguageTransitionProvider';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, Layers, Sparkles, X, PlayCircle } from 'lucide-react';

export default function LanguageTransitionSettings() {
  const { 
    transitionStyle, 
    setTransitionStyle,
    triggerManualTransition 
  } = useLanguageTransition();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-8 w-8 p-0 text-muted-foreground hover:text-primary hover:bg-accent/50 transition-colors"
        >
          <Settings className="h-4 w-4" />
          <span className="sr-only">Language transition settings</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
          Language Transition Style
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <DropdownMenuItem
          onClick={() => setTransitionStyle('classic')}
          className={`flex items-center gap-2 ${
            transitionStyle === 'classic' ? 'bg-accent text-accent-foreground' : ''
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>Classic</span>
          {transitionStyle === 'classic' && (
            <span className="ml-auto text-xs text-muted-foreground">Current</span>
          )}
        </DropdownMenuItem>
        
        <DropdownMenuItem
          onClick={() => setTransitionStyle('minimal')}
          className={`flex items-center gap-2 ${
            transitionStyle === 'minimal' ? 'bg-accent text-accent-foreground' : ''
          }`}
        >
          <X className="h-4 w-4" />
          <span>Minimal</span>
          {transitionStyle === 'minimal' && (
            <span className="ml-auto text-xs text-muted-foreground">Current</span>
          )}
        </DropdownMenuItem>
        
        <DropdownMenuItem
          onClick={() => setTransitionStyle('elegant')}
          className={`flex items-center gap-2 ${
            transitionStyle === 'elegant' ? 'bg-accent text-accent-foreground' : ''
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>Elegant</span>
          {transitionStyle === 'elegant' && (
            <span className="ml-auto text-xs text-muted-foreground">Current</span>
          )}
        </DropdownMenuItem>
        
        <DropdownMenuItem
          onClick={() => setTransitionStyle('none')}
          className={`flex items-center gap-2 ${
            transitionStyle === 'none' ? 'bg-accent text-accent-foreground' : ''
          }`}
        >
          <X className="h-4 w-4" />
          <span>None</span>
          {transitionStyle === 'none' && (
            <span className="ml-auto text-xs text-muted-foreground">Current</span>
          )}
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem
          onClick={triggerManualTransition}
          disabled={transitionStyle === 'none'}
          className="flex items-center gap-2"
        >
          <PlayCircle className="h-4 w-4" />
          <span>Preview Transition</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}