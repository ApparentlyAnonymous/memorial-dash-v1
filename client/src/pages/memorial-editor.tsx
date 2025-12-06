import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  LayoutDashboard, 
  BookOpen, 
  Clock, 
  Images, 
  Sparkles, 
  Palette, 
  Globe, 
  BarChart3,
  ArrowLeft,
  Save,
  Loader2
} from "lucide-react";
import { OverviewTab } from "@/components/memorial/overview-tab";
import { BiographyTab } from "@/components/memorial/biography-tab";
import { TimelineTab } from "@/components/memorial/timeline-tab";
import { GalleryTab } from "@/components/memorial/gallery-tab";
import { AiToolsTab } from "@/components/memorial/ai-tools-tab";
import { ThemeTab } from "@/components/memorial/theme-tab";
import { PublishTab } from "@/components/memorial/publish-tab";
import { AnalyticsManagementTab } from "@/components/memorial/analytics-management-tab";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Memorial } from "@shared/schema";

export default function MemorialEditor() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();

  const { data: memorial, isLoading, error } = useQuery<Memorial>({
    queryKey: ["/api/memorials", params.id],
  });

  const updateMemorialMutation = useMutation({
    mutationFn: async (updates: Partial<Memorial>) => {
      const response = await apiRequest("PUT", `/api/memorials/${params.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/memorials", params.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/memorials"] });
      toast({
        title: "Changes saved",
        description: "Your memorial has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !memorial) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold">Memorial not found</h2>
          <p className="text-muted-foreground mt-1">The memorial you're looking for doesn't exist.</p>
          <Button className="mt-4" onClick={() => navigate("/dashboard")}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const initials = memorial.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "biography", label: "Biography", icon: BookOpen },
    { id: "timeline", label: "Timeline", icon: Clock },
    { id: "gallery", label: "Gallery", icon: Images },
    { id: "ai-tools", label: "AI Tools", icon: Sparkles },
    { id: "theme", label: "Theme & Layout", icon: Palette },
    { id: "publish", label: "Publish", icon: Globe },
    { id: "analytics", label: "Analytics & Management", icon: BarChart3 },
  ];

  const handleSave = () => {
    updateMemorialMutation.mutate({});
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild data-testid="button-back-dashboard">
                <Link href="/dashboard">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-accent text-accent-foreground text-lg font-medium">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display text-xl font-semibold" data-testid="text-memorial-title">
                    {memorial.fullName}
                  </h1>
                  {memorial.memorialType === "premium" && (
                    <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                      Premium
                    </Badge>
                  )}
                  {memorial.isPublished && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                      Published
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <Progress value={memorial.progress} className="h-2 w-24" />
                  <span className="text-sm text-muted-foreground">
                    {memorial.progress}% complete
                  </span>
                </div>
              </div>
            </div>
            <Button 
              className="gap-2" 
              onClick={handleSave}
              disabled={updateMemorialMutation.isPending}
              data-testid="button-save-memorial"
            >
              {updateMemorialMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
              <TabsList className="inline-flex w-auto min-w-full md:min-w-0 h-auto p-1 bg-muted">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="gap-2 px-3 py-2 whitespace-nowrap data-[state=active]:bg-background"
                    data-testid={`tab-${tab.id}`}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value="overview" className="mt-6">
              <OverviewTab memorial={memorial} onUpdate={updateMemorialMutation.mutate} />
            </TabsContent>
            <TabsContent value="biography" className="mt-6">
              <BiographyTab memorial={memorial} onUpdate={updateMemorialMutation.mutate} />
            </TabsContent>
            <TabsContent value="timeline" className="mt-6">
              <TimelineTab memorialId={memorial.id} />
            </TabsContent>
            <TabsContent value="gallery" className="mt-6">
              <GalleryTab memorialId={memorial.id} />
            </TabsContent>
            <TabsContent value="ai-tools" className="mt-6">
              <AiToolsTab memorialId={memorial.id} />
            </TabsContent>
            <TabsContent value="theme" className="mt-6">
              <ThemeTab memorial={memorial} onUpdate={updateMemorialMutation.mutate} />
            </TabsContent>
            <TabsContent value="publish" className="mt-6">
              <PublishTab memorial={memorial} onUpdate={updateMemorialMutation.mutate} />
            </TabsContent>
            <TabsContent value="analytics" className="mt-6">
              <AnalyticsManagementTab memorial={memorial} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
