import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Eye, 
  Users, 
  Clock, 
  MessageSquare, 
  Heart,
  Gift,
  Flame,
  CheckCircle,
  EyeOff,
  Trash2,
  Flag,
  Loader2
} from "lucide-react";
import type { Memorial, Tribute, ActivityLog } from "@shared/schema";
import { StatCard } from "@/components/dashboard/stat-card";
import { formatDistanceToNow } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface AnalyticsManagementTabProps {
  memorial: Memorial;
}

export function AnalyticsManagementTab({ memorial }: AnalyticsManagementTabProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: tributes = [], isLoading: tributesLoading } = useQuery<Tribute[]>({
    queryKey: ["/api/memorials", memorial.id, "tributes"],
  });

  const { data: activityLogs = [], isLoading: logsLoading } = useQuery<ActivityLog[]>({
    queryKey: ["/api/memorials", memorial.id, "activity"],
  });

  const updateTributeMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PUT", `/api/tributes/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/memorials", memorial.id, "tributes"] });
    },
  });

  const deleteTributeMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/tributes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/memorials", memorial.id, "tributes"] });
    },
  });

  const formatTime = (dateStr: string) => {
    try {
      return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
    } catch {
      return dateStr;
    }
  };

  const handleApprove = (id: string) => {
    updateTributeMutation.mutate({ id, status: "approved" });
  };

  const handleHide = (id: string) => {
    updateTributeMutation.mutate({ id, status: "hidden" });
  };

  const handleDelete = (id: string) => {
    deleteTributeMutation.mutate(id);
  };

  const handleReport = (id: string) => {
    updateTributeMutation.mutate({ id, status: "reported" });
  };

  const filteredTributes = tributes.filter((t) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "messages") return t.type === "message";
    if (activeFilter === "tributes") return t.type === "tribute";
    if (activeFilter === "gifts") return t.type === "gift";
    if (activeFilter === "reported") return t.status === "reported";
    return true;
  });

  const stats = {
    tributes: tributes.filter((t) => t.type === "tribute").length,
    messages: tributes.filter((t) => t.type === "message").length,
    gifts: tributes.filter((t) => t.type === "gift").length,
  };

  const getTypeIcon = (type: string, giftType?: string | null) => {
    if (type === "gift") {
      if (giftType === "candle") return <Flame className="h-4 w-4 text-amber-500" />;
      if (giftType === "flowers") return <Gift className="h-4 w-4 text-pink-500" />;
      return <Gift className="h-4 w-4 text-muted-foreground" />;
    }
    if (type === "tribute") return <Heart className="h-4 w-4 text-rose-500" />;
    return <MessageSquare className="h-4 w-4 text-blue-500" />;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Approved</Badge>;
      case "pending":
        return <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">Pending</Badge>;
      case "hidden":
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300">Hidden</Badge>;
      case "reported":
        return <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">Reported</Badge>;
      default:
        return null;
    }
  };

  const isLoading = tributesLoading || logsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-semibold">
          See How Their Memorial Is Being Visited & Shared
        </h2>
        <p className="text-muted-foreground mt-1">
          View memorial activity, manage tributes, and keep this space safe and respectful.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Views"
          value={memorial.totalViews}
          description="Number of times this memorial has been viewed"
          icon={Eye}
        />
        <StatCard
          title="Unique Visitors"
          value={memorial.uniqueVisitors}
          description="How many unique people have visited"
          icon={Users}
        />
        <StatCard
          title="Tributes Received"
          value={stats.tributes}
          description="Heartfelt tributes left by visitors"
          icon={Heart}
        />
        <StatCard
          title="Gifts & Candles"
          value={stats.gifts}
          description="Virtual gifts and candles sent"
          icon={Flame}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activityLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No recent activity</p>
              ) : (
                activityLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 text-sm" data-testid={`activity-log-${log.id}`}>
                    <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                    <div className="flex-1">
                      <p>{log.description}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {formatTime(log.createdAt)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Engagement Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 grid-cols-3">
              <div className="text-center p-4 rounded-lg bg-muted">
                <MessageSquare className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{stats.messages}</p>
                <p className="text-sm text-muted-foreground">Messages</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted">
                <Heart className="h-6 w-6 text-rose-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{stats.tributes}</p>
                <p className="text-sm text-muted-foreground">Tributes</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted">
                <Flame className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{stats.gifts}</p>
                <p className="text-sm text-muted-foreground">Gifts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle className="text-lg">Manage Messages, Tributes & Gifts</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Review everything that's been shared on this memorial. Approve, hide, or report content to keep this space safe and comforting.
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveFilter}>
            <TabsList className="mb-4">
              <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
              <TabsTrigger value="messages" data-testid="tab-messages">Messages</TabsTrigger>
              <TabsTrigger value="tributes" data-testid="tab-tributes">Tributes</TabsTrigger>
              <TabsTrigger value="gifts" data-testid="tab-gifts">Gifts & Candles</TabsTrigger>
              <TabsTrigger value="reported" data-testid="tab-reported">
                Reported
                {tributes.filter((t) => t.status === "reported").length > 0 && (
                  <Badge variant="destructive" className="ml-1.5 h-5 w-5 p-0 justify-center">
                    {tributes.filter((t) => t.status === "reported").length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <div className="space-y-3">
              {filteredTributes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No items to display</p>
                </div>
              ) : (
                filteredTributes.map((tribute) => (
                  <Card key={tribute.id} data-testid={`tribute-item-${tribute.id}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-accent text-accent-foreground">
                            {tribute.senderName.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium">{tribute.senderName}</span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              {getTypeIcon(tribute.type, tribute.giftType)}
                              {tribute.type === "gift" ? tribute.giftType : tribute.type}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {formatTime(tribute.createdAt)}
                            </span>
                            {getStatusBadge(tribute.status)}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {tribute.content}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {tribute.status !== "approved" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-green-600"
                              onClick={() => handleApprove(tribute.id)}
                              disabled={updateTributeMutation.isPending}
                              data-testid={`button-approve-${tribute.id}`}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleHide(tribute.id)}
                            disabled={updateTributeMutation.isPending}
                            data-testid={`button-hide-${tribute.id}`}
                          >
                            <EyeOff className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => handleDelete(tribute.id)}
                            disabled={deleteTributeMutation.isPending}
                            data-testid={`button-delete-${tribute.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          {tribute.status !== "reported" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-amber-600"
                              onClick={() => handleReport(tribute.id)}
                              disabled={updateTributeMutation.isPending}
                              data-testid={`button-report-${tribute.id}`}
                            >
                              <Flag className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </Tabs>

          <p className="text-xs text-muted-foreground mt-4 pt-4 border-t">
            Only approve content that feels respectful. You can change your decision at any time.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
