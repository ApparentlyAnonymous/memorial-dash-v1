import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Sparkles, ImagePlus, Play, MoreHorizontal, Loader2 } from "lucide-react";
import type { GalleryItem } from "@shared/schema";

interface GalleryTabProps {
  memorialId: string;
}

export function GalleryTab({ memorialId }: GalleryTabProps) {
  const { data: items = [], isLoading } = useQuery<GalleryItem[]>({
    queryKey: ["/api/memorials", memorialId, "gallery"],
  });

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
            A Place for Every Photo & Video
          </h2>
          <p className="text-muted-foreground mt-1">
            Upload photos, videos, documents, and voice notes.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 relative" data-testid="button-ai-enhance-gallery">
            <Sparkles className="h-4 w-4" />
            AI Enhance
            <Badge 
              variant="secondary" 
              className="absolute -top-2 -right-2 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 text-xs px-1.5"
            >
              Premium
            </Badge>
          </Button>
          <Button className="gap-2" data-testid="button-upload-media">
            <Upload className="h-4 w-4" />
            Upload
          </Button>
        </div>
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <ImagePlus className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">No Media Yet</h3>
                <p className="text-muted-foreground mt-1 max-w-sm">
                  Start uploading photos, videos, and other media to preserve their memory.
                </p>
              </div>
              <Button className="gap-2 mt-2" data-testid="button-upload-first-media">
                <Upload className="h-4 w-4" />
                Upload First Photo
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <Card className="aspect-square flex items-center justify-center border-2 border-dashed cursor-pointer hover-elevate transition-all">
            <CardContent className="p-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Upload</span>
              </div>
            </CardContent>
          </Card>
          
          {items.map((item) => (
            <Card 
              key={item.id} 
              className="aspect-square relative group cursor-pointer overflow-visible"
              data-testid={`gallery-item-${item.id}`}
            >
              <div className="absolute inset-0 rounded-xl bg-muted flex items-center justify-center">
                {item.type === "video" ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/80">
                      <Play className="h-6 w-6" />
                    </div>
                    <span className="text-xs text-muted-foreground">Video</span>
                  </div>
                ) : (
                  <ImagePlus className="h-12 w-12 text-muted-foreground" />
                )}
              </div>
              <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Button size="icon" variant="ghost" className="text-white">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>
              {item.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent rounded-b-xl">
                  <p className="text-xs text-white truncate">{item.caption}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
