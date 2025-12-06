import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Upload, Calendar, Sparkles, Users, ImagePlus } from "lucide-react";
import type { Memorial } from "@shared/schema";

interface OverviewTabProps {
  memorial: Memorial;
  onUpdate?: (updates: Partial<Memorial>) => void;
}

export function OverviewTab({ memorial, onUpdate }: OverviewTabProps) {
  const [fullName, setFullName] = useState(memorial.fullName);
  const [dateOfBirth, setDateOfBirth] = useState(memorial.dateOfBirth);
  const [dateOfPassing, setDateOfPassing] = useState(memorial.dateOfPassing);
  const [relation, setRelation] = useState(memorial.relation);

  const initials = fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleBlur = () => {
    if (onUpdate) {
      onUpdate({
        fullName,
        dateOfBirth,
        dateOfPassing,
        relation,
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-semibold">
          Let's Build Their Story, One Piece at a Time
        </h2>
        <p className="text-muted-foreground mt-1">
          Fill in the details, upload photos, and use AI to enhance the tribute.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={handleBlur}
                data-testid="input-edit-name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <Input 
                  type="date" 
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  onBlur={handleBlur}
                  data-testid="input-edit-dob"
                />
              </div>
              <div className="space-y-2">
                <Label>Date of Passing</Label>
                <Input 
                  type="date" 
                  value={dateOfPassing}
                  onChange={(e) => setDateOfPassing(e.target.value)}
                  onBlur={handleBlur}
                  data-testid="input-edit-dop"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Relation</Label>
              <Input 
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                onBlur={handleBlur}
                data-testid="input-edit-relation"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Featured Photo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarFallback className="bg-accent text-accent-foreground text-2xl font-medium">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <p className="text-sm text-muted-foreground mb-4">
                Upload a featured photo for the memorial
              </p>
              <Button variant="outline" className="gap-2" data-testid="button-upload-featured-photo">
                <ImagePlus className="h-4 w-4" />
                Upload Photo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-upload-photos">
              <Upload className="h-5 w-5" />
              <span>Upload Photos</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-add-timeline">
              <Calendar className="h-5 w-5" />
              <span>Add Timeline Event</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-generate-story">
              <Sparkles className="h-5 w-5" />
              <span>Generate AI Story</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-invite-family">
              <Users className="h-5 w-5" />
              <span>Invite Family Members</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Memorial Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="text-center p-4 rounded-lg bg-muted">
              <p className="text-2xl font-bold text-foreground">{memorial.totalViews.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Views</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted">
              <p className="text-2xl font-bold text-foreground">{memorial.uniqueVisitors.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Unique Visitors</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted">
              <p className="text-2xl font-bold text-foreground">{memorial.progress}%</p>
              <p className="text-sm text-muted-foreground">Complete</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
