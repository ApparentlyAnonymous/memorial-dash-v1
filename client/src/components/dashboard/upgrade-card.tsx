import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Check } from "lucide-react";

interface UpgradeCardProps {
  onUpgrade?: () => void;
}

export function UpgradeCard({ onUpgrade }: UpgradeCardProps) {
  const features = [
    "Family Vault access",
    "Unlimited AI Tools",
    "Priority Support",
    "Advanced Analytics",
  ];

  return (
    <Card className="bg-gradient-to-br from-primary/5 via-primary/10 to-accent/20 border-primary/20" data-testid="card-upgrade">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Crown className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-xl font-semibold">
              Unlock the Full Timeli Experience
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Family Vault + Unlimited AI Tools + Priority Support
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-primary" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Button 
            className="w-full" 
            onClick={onUpgrade}
            data-testid="button-upgrade"
          >
            Upgrade to Premium
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
