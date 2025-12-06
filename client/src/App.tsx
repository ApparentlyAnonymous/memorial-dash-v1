import { Switch, Route } from "wouter";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { TopBar } from "@/components/dashboard/top-bar";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import MemorialEditor from "@/pages/memorial-editor";
import { useState } from "react";
import { CreateMemorialModal } from "@/components/dashboard/create-memorial-modal";
import { useLocation } from "wouter";
import type { Memorial, InsertMemorial } from "@shared/schema";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [, navigate] = useLocation();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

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

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <TopBar onCreateMemorial={() => setIsCreateModalOpen(true)} />
          <main className="flex-1 overflow-hidden flex flex-col">
            {children}
          </main>
        </div>
      </div>
      <CreateMemorialModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onCreateMemorial={handleCreateMemorial}
        isLoading={createMemorialMutation.isPending}
      />
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/dashboard">
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      <Route path="/memorials/:id/edit">
        <DashboardLayout>
          <MemorialEditor />
        </DashboardLayout>
      </Route>
      <Route path="/memorials">
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="timeli-ui-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
