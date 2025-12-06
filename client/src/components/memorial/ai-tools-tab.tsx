import { AiToolCard } from "@/components/dashboard/ai-tool-card";
import { aiTools } from "@/lib/dummy-data";

interface AiToolsTabProps {
  memorialId: string;
}

export function AiToolsTab({ memorialId }: AiToolsTabProps) {
  const handleTryNow = (toolId: string) => {
    console.log(`Try now clicked for tool: ${toolId}`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-semibold">
          AI Tools to Preserve Their Memory
        </h2>
        <p className="text-muted-foreground mt-1">
          Use our AI-powered tools to enhance and bring life to your memorial.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {aiTools.map((tool) => (
          <AiToolCard
            key={tool.id}
            {...tool}
            onTryNow={() => handleTryNow(tool.id)}
          />
        ))}
      </div>
    </div>
  );
}
