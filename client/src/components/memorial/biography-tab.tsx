import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PenLine, Sparkles, Lightbulb } from "lucide-react";
import type { Memorial } from "@shared/schema";

interface BiographyTabProps {
  memorial: Memorial;
  onUpdate?: (updates: Partial<Memorial>) => void;
}

export function BiographyTab({ memorial, onUpdate }: BiographyTabProps) {
  const [biography, setBiography] = useState(memorial.biography || "");
  const [mode, setMode] = useState<"manual" | "ai" | null>(null);

  const handleSave = () => {
    if (onUpdate) {
      onUpdate({ biography });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-semibold">Tell Their Story</h2>
        <p className="text-muted-foreground mt-1">
          Create a meaningful biography that honors their memory.
        </p>
      </div>

      {!mode ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Card 
            className="cursor-pointer hover-elevate transition-all"
            onClick={() => setMode("manual")}
            data-testid="card-write-manually"
          >
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
                  <PenLine className="h-7 w-7 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Write Manually</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Write the biography yourself with our easy-to-use editor.
                  </p>
                </div>
                <Button variant="outline" className="mt-2">Get Started</Button>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer hover-elevate transition-all"
            onClick={() => setMode("ai")}
            data-testid="card-use-ai"
          >
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Sparkles className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Use AI Story Builder</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Share memories and let AI craft a beautiful biography.
                  </p>
                </div>
                <Button variant="outline" className="mt-2">Try AI Builder</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {mode === "manual" ? (
                <>
                  <PenLine className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">Manual Editor</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span className="font-medium">AI Story Builder</span>
                </>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={() => setMode(null)}>
              Change Method
            </Button>
          </div>

          {mode === "ai" && (
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-primary mt-0.5" />
                  <p className="text-sm">
                    Share memories, milestones, stories, or notes. AI will turn them into a beautifully written biography.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {mode === "manual" ? "Biography" : "Share Your Memories"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder={
                  mode === "manual"
                    ? "Write the biography here..."
                    : "Share stories, memories, personality traits, achievements, favorite sayings, hobbies, and anything else you'd like to include..."
                }
                value={biography}
                onChange={(e) => setBiography(e.target.value)}
                className="min-h-[300px] text-base leading-relaxed"
                data-testid="textarea-biography"
              />
              <div className="flex items-center justify-between mt-4 pt-4 border-t gap-4">
                <p className="text-sm text-muted-foreground">
                  {biography.length} characters
                </p>
                <div className="flex items-center gap-2">
                  {mode === "ai" && (
                    <Button variant="outline" className="gap-2" data-testid="button-generate-biography">
                      <Sparkles className="h-4 w-4" />
                      Generate Biography
                    </Button>
                  )}
                  <Button onClick={handleSave} data-testid="button-save-biography">Save Biography</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
