import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TopBarProps {
  onCreateMemorial: () => void;
}

export function TopBar({ onCreateMemorial }: TopBarProps) {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search memorials, names..."
            className="w-64 pl-9 rounded-full bg-muted border-0"
            data-testid="input-search"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Button 
          onClick={onCreateMemorial}
          className="gap-2"
          data-testid="button-create-memorial"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Create Memorial</span>
        </Button>
        <Avatar className="h-9 w-9" data-testid="avatar-user">
          <AvatarFallback className="bg-primary text-primary-foreground">J</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
