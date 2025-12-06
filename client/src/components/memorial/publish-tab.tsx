import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Globe, Lock, Users, Eye, Share2, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Memorial } from "@shared/schema";

interface PublishTabProps {
  memorial: Memorial;
  onUpdate?: (updates: Partial<Memorial>) => void;
}

export function PublishTab({ memorial, onUpdate }: PublishTabProps) {
  const [isPublic, setIsPublic] = useState(memorial.isPublic);
  const [password, setPassword] = useState(memorial.password || "");
  const [familyOnly, setFamilyOnly] = useState(memorial.familyOnly);
  const { toast } = useToast();

  const handleVisibilityChange = (value: boolean) => {
    setIsPublic(value);
    if (onUpdate) {
      onUpdate({ isPublic: value });
    }
  };

  const handleFamilyOnlyChange = (value: boolean) => {
    setFamilyOnly(value);
    if (onUpdate) {
      onUpdate({ familyOnly: value });
    }
  };

  const handlePasswordBlur = () => {
    if (onUpdate) {
      onUpdate({ password: password || null });
    }
  };

  const handlePublish = () => {
    if (onUpdate) {
      onUpdate({ isPublished: true });
      toast({
        title: "Memorial Published",
        description: "Your memorial is now live and can be shared with others.",
      });
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`timeli.com/memorial/${memorial.id}`);
    toast({
      title: "Link Copied",
      description: "The memorial link has been copied to your clipboard.",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-semibold">
          Your Memorial Is Ready to Go Live
        </h2>
        <p className="text-muted-foreground mt-1">
          Configure privacy settings and publish your memorial.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Visibility Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  {isPublic ? (
                    <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                  ) : (
                    <Lock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  )}
                  <div>
                    <Label className="text-base font-medium">
                      {isPublic ? "Public" : "Private"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {isPublic
                        ? "Anyone with the link can view this memorial"
                        : "Only people you share the link with can view"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={isPublic}
                  onCheckedChange={handleVisibilityChange}
                  data-testid="switch-visibility"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Lock className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <Label className="text-base font-medium">Password Protection</Label>
                      <p className="text-sm text-muted-foreground">
                        Require a password to view the memorial
                      </p>
                    </div>
                  </div>
                </div>
                <Input
                  type="password"
                  placeholder="Enter password (optional)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={handlePasswordBlur}
                  data-testid="input-password"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <Label className="text-base font-medium">Family-Only Mode</Label>
                      <Badge 
                        variant="secondary" 
                        className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 text-xs"
                      >
                        Premium
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Only invited family members can access
                    </p>
                  </div>
                </div>
                <Switch
                  checked={familyOnly}
                  onCheckedChange={handleFamilyOnlyChange}
                  data-testid="switch-family-only"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Share Link</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Input
                  readOnly
                  value={`timeli.com/memorial/${memorial.id}`}
                  className="bg-muted"
                  data-testid="input-share-link"
                />
                <Button variant="outline" size="icon" onClick={handleCopyLink} data-testid="button-copy-link">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video rounded-lg bg-muted flex items-center justify-center border">
                <div className="text-center">
                  <Eye className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Memorial Preview</p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4" data-testid="button-preview">
                <Eye className="h-4 w-4 mr-2" />
                View Full Preview
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/5 via-primary/10 to-accent/20 border-primary/20">
            <CardContent className="p-6 text-center">
              {memorial.isPublished ? (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-3">
                    <Check className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">Memorial is Live</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your memorial is published and can be shared with family and friends.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-display text-xl font-semibold mb-2">Ready to Publish?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Make this memorial live and share it with family and friends.
                  </p>
                  <Button size="lg" className="w-full" onClick={handlePublish} data-testid="button-publish">
                    <Globe className="h-4 w-4 mr-2" />
                    Publish Memorial
                  </Button>
                  <p className="text-xs text-muted-foreground mt-3">
                    You can always update or add more later.
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
