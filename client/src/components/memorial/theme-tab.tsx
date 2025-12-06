import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { themes } from "@/lib/dummy-data";
import type { Memorial } from "@shared/schema";

interface ThemeTabProps {
  memorial: Memorial;
  onUpdate?: (updates: Partial<Memorial>) => void;
}

export function ThemeTab({ memorial, onUpdate }: ThemeTabProps) {
  const [selectedTheme, setSelectedTheme] = useState(memorial.theme);

  const themePreviewColors: Record<string, { bg: string; accent: string }> = {
    classic: { bg: "bg-amber-50 dark:bg-amber-950/20", accent: "bg-amber-200 dark:bg-amber-800/40" },
    modern: { bg: "bg-slate-50 dark:bg-slate-950/20", accent: "bg-slate-200 dark:bg-slate-800/40" },
    minimal: { bg: "bg-neutral-50 dark:bg-neutral-950/20", accent: "bg-neutral-200 dark:bg-neutral-800/40" },
    journal: { bg: "bg-stone-50 dark:bg-stone-950/20", accent: "bg-stone-200 dark:bg-stone-800/40" },
    cinematic: { bg: "bg-zinc-900 dark:bg-zinc-950", accent: "bg-zinc-700 dark:bg-zinc-800" },
  };

  const handleApply = () => {
    if (onUpdate) {
      onUpdate({ theme: selectedTheme });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-semibold">
          Choose a Style That Reflects Their Life
        </h2>
        <p className="text-muted-foreground mt-1">
          Select a theme that best captures the essence of their memory.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {themes.map((theme) => {
          const colors = themePreviewColors[theme.id] || themePreviewColors.classic;
          const isSelected = selectedTheme === theme.id;

          return (
            <Card
              key={theme.id}
              className={cn(
                "cursor-pointer transition-all hover-elevate relative",
                isSelected && "ring-2 ring-primary"
              )}
              onClick={() => setSelectedTheme(theme.id)}
              data-testid={`card-theme-${theme.id}`}
            >
              {theme.premium && (
                <Badge 
                  variant="secondary" 
                  className="absolute top-3 right-3 z-10 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                >
                  Premium
                </Badge>
              )}
              <CardContent className="p-0">
                <div className={cn("aspect-video rounded-t-xl p-4", colors.bg)}>
                  <div className="h-full rounded-lg border bg-background/80 p-3 space-y-2">
                    <div className={cn("h-3 w-16 rounded", colors.accent)} />
                    <div className={cn("h-2 w-24 rounded", colors.accent, "opacity-60")} />
                    <div className={cn("h-2 w-20 rounded", colors.accent, "opacity-40")} />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{theme.name}</h3>
                      <p className="text-sm text-muted-foreground">{theme.description}</p>
                    </div>
                    {isSelected && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={handleApply} data-testid="button-save-theme">
          <Palette className="h-4 w-4 mr-2" />
          Apply Theme
        </Button>
      </div>
    </div>
  );
}
