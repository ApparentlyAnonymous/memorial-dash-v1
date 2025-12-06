import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Video, Mic, Film, ImagePlus, Sparkles, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Video,
  Mic,
  Film,
  ImagePlus,
  Sparkles,
};

interface AiToolCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  processingTime?: string;
  premium?: boolean;
  onTryNow?: () => void;
}

export function AiToolCard({
  id,
  name,
  description,
  icon,
  processingTime,
  premium = false,
  onTryNow,
}: AiToolCardProps) {
  const Icon = iconMap[icon] || Sparkles;

  return (
    <Card className="hover-elevate transition-all duration-200 relative" data-testid={`card-ai-tool-${id}`}>
      {premium && (
        <Badge 
          variant="secondary" 
          className="absolute top-4 right-4 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
        >
          Premium
        </Badge>
      )}
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold" data-testid={`text-ai-tool-name-${id}`}>{name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
            {processingTime && (
              <p className="text-xs text-muted-foreground mt-2">
                Processing time: {processingTime}
              </p>
            )}
          </div>
        </div>
        <div className="mt-4 pt-4 border-t">
          <Button 
            variant="outline" 
            className="w-full"
            onClick={onTryNow}
            data-testid={`button-try-${id}`}
          >
            Try Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
