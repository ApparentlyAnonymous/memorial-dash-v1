import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight } from "lucide-react";
import type { Memorial } from "@shared/schema";

interface RecentMemorialCardProps {
  memorial: Memorial;
}

export function RecentMemorialCard({ memorial }: RecentMemorialCardProps) {
  const initials = memorial.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-memorial-${memorial.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback className="bg-accent text-accent-foreground text-lg font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg font-semibold truncate" data-testid={`text-memorial-name-${memorial.id}`}>
              {memorial.fullName}
            </h3>
            <p className="text-sm text-muted-foreground">{memorial.relation}</p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Progress value={memorial.progress} className="h-2 flex-1" />
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  {memorial.progress}% Complete
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t">
          <Button asChild variant="ghost" className="w-full justify-between" data-testid={`button-continue-editing-${memorial.id}`}>
            <Link href={`/memorials/${memorial.id}/edit`}>
              Continue Editing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
