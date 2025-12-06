import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { RecentMemorialCard } from "@/components/dashboard/recent-memorial-card";
import { AiToolCard } from "@/components/dashboard/ai-tool-card";
import { UpgradeCard } from "@/components/dashboard/upgrade-card";
import { CreateMemorialModal } from "@/components/dashboard/create-memorial-modal";
import { aiTools } from "@/lib/dummy-data";
import { Plus, Heart, Loader2 } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Memorial, InsertMemorial } from "@shared/schema";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { data: memorials = [], isLoading, error } = useQuery<Memorial[]>({
    queryKey: ["/api/memorials"],
  });

  const createMemorialMutation = useMutation({
    mutationFn: async (data: InsertMemorial) => {
      const response = await apiRequest("POST", "/api/memorials", data);
      return response.json();
    },
    onSuccess: (newMemorial: Memorial) => {
      queryClient.invalidateQueries({ queryKey: ["/api/memorials"] });
      setIsCreateModalOpen(false);
      navigate(`/memorials/${newMemorial.id}/edit`);
    },
  });

  const handleCreateMemorial = (data: {
    fullName: string;
    dateOfBirth: string;
    dateOfPassing: string;
    relation: string;
    memorialType: string;
  }) => {
    createMemorialMutation.mutate({
      fullName: data.fullName,
      dateOfBirth: data.dateOfBirth,
      dateOfPassing: data.dateOfPassing,
      relation: data.relation,
      memorialType: data.memorialType,
    });
  };

  const displayedAiTools = aiTools.slice(0, 4);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-10">
        <section className="text-center py-8 space-y-4">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Heart className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
            Welcome to Timeli
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            A Place Where Every Memory Lives Forever
          </p>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Create memorials, preserve stories, and bring loved ones to life with AI-powered tools.
          </p>
          <div className="pt-4">
            <Button 
              size="lg" 
              className="gap-2" 
              onClick={() => setIsCreateModalOpen(true)}
              disabled={createMemorialMutation.isPending}
              data-testid="button-create-memorial-hero"
            >
              {createMemorialMutation.isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Plus className="h-5 w-5" />
              )}
              Create a New Memorial
            </Button>
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-semibold">Recent Memorials</h2>
            <p className="text-muted-foreground mt-1">Pick up where you left off.</p>
          </div>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <div className="text-center py-12 rounded-xl border-2 border-dashed border-destructive/50">
              <p className="text-destructive">Failed to load memorials. Please try again.</p>
            </div>
          ) : memorials.length === 0 ? (
            <div className="text-center py-12 rounded-xl border-2 border-dashed">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-lg">No memorials yet</h3>
              <p className="text-muted-foreground mt-1 mb-4">
                Create your first memorial to get started.
              </p>
              <Button onClick={() => setIsCreateModalOpen(true)}>
                Create Memorial
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {memorials.slice(0, 6).map((memorial) => (
                <RecentMemorialCard key={memorial.id} memorial={memorial} />
              ))}
            </div>
          )}
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-semibold">Your AI Tools</h2>
            <p className="text-muted-foreground mt-1">Enhance your memorials with AI</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {displayedAiTools.map((tool) => (
              <AiToolCard
                key={tool.id}
                {...tool}
                onTryNow={() => console.log(`Try now: ${tool.id}`)}
              />
            ))}
          </div>
        </section>

        <section>
          <UpgradeCard onUpgrade={() => console.log("Upgrade clicked")} />
        </section>
      </div>

      <CreateMemorialModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onCreateMemorial={handleCreateMemorial}
        isLoading={createMemorialMutation.isPending}
      />
    </div>
  );
}
