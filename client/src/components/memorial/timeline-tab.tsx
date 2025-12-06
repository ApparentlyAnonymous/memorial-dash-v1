import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Sparkles, Calendar, ImagePlus, Loader2 } from "lucide-react";
import type { TimelineEvent } from "@shared/schema";
import { format } from "date-fns";

interface TimelineTabProps {
  memorialId: string;
}

export function TimelineTab({ memorialId }: TimelineTabProps) {
  const { data: events = [], isLoading } = useQuery<TimelineEvent[]>({
    queryKey: ["/api/memorials", memorialId, "timeline"],
  });

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), "MMMM d, yyyy");
    } catch {
      return dateStr;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-display text-2xl font-semibold">
            Build the Timeline of Their Life
          </h2>
          <p className="text-muted-foreground mt-1">
            Add moments that mattered — from childhood memories to life achievements.
          </p>
        </div>
        <Button className="gap-2" data-testid="button-add-event">
          <Plus className="h-4 w-4" />
          Add Timeline Event
        </Button>
      </div>

      {events.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">No Timeline Events Yet</h3>
                <p className="text-muted-foreground mt-1 max-w-sm">
                  Start building their story by adding important life events and milestones.
                </p>
              </div>
              <Button className="gap-2 mt-2" data-testid="button-add-first-event">
                <Plus className="h-4 w-4" />
                Add First Event
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
          <div className="space-y-6">
            {events.map((event) => (
              <div key={event.id} className="relative pl-14" data-testid={`timeline-event-${event.id}`}>
                <div className="absolute left-4 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary ring-4 ring-background">
                  <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                </div>
                <Card className="hover-elevate transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      {event.photo ? (
                        <Avatar className="h-16 w-16 rounded-lg">
                          <AvatarFallback className="rounded-lg bg-muted">
                            <ImagePlus className="h-6 w-6 text-muted-foreground" />
                          </AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-dashed">
                          <ImagePlus className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div>
                            <h3 className="font-semibold">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {formatDate(event.date)}
                            </p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="gap-1.5"
                            data-testid={`button-enhance-event-${event.id}`}
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            AI Enhance
                          </Button>
                        </div>
                        {event.description && (
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                            {event.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
