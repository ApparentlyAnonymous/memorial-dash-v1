import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Heart, Crown, Check, Loader2 } from "lucide-react";

const step1Schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  dateOfPassing: z.string().min(1, "Date of passing is required"),
  relation: z.string().min(1, "Relation is required"),
});

type Step1Data = z.infer<typeof step1Schema>;

interface CreateMemorialModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateMemorial: (data: Step1Data & { memorialType: string }) => void;
  isLoading?: boolean;
}

export function CreateMemorialModal({
  open,
  onOpenChange,
  onCreateMemorial,
  isLoading = false,
}: CreateMemorialModalProps) {
  const [step, setStep] = useState(1);
  const [memorialType, setMemorialType] = useState<"standard" | "premium">("standard");
  const [step1Data, setStep1Data] = useState<Step1Data | null>(null);

  const form = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      fullName: "",
      dateOfBirth: "",
      dateOfPassing: "",
      relation: "",
    },
  });

  const handleStep1Submit = (data: Step1Data) => {
    setStep1Data(data);
    setStep(2);
  };

  const handleCreateMemorial = () => {
    if (step1Data) {
      onCreateMemorial({ ...step1Data, memorialType });
    }
  };

  const handleClose = () => {
    setStep(1);
    setMemorialType("standard");
    setStep1Data(null);
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {step === 1 ? "Start a Memorial" : "Choose Memorial Type"}
          </DialogTitle>
          <DialogDescription>
            {step === 1
              ? "Enter the basic details to begin creating a memorial."
              : "Select the type of memorial you'd like to create."}
          </DialogDescription>
        </DialogHeader>

        {step === 1 ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleStep1Submit)} className="space-y-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter their full name" 
                        {...field} 
                        data-testid="input-memorial-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Birth</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          data-testid="input-date-of-birth"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dateOfPassing"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Passing</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          data-testid="input-date-of-passing"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="relation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relation to You</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-relation">
                          <SelectValue placeholder="Select relation" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="mother">Mother</SelectItem>
                        <SelectItem value="father">Father</SelectItem>
                        <SelectItem value="grandmother">Grandmother</SelectItem>
                        <SelectItem value="grandfather">Grandfather</SelectItem>
                        <SelectItem value="spouse">Spouse</SelectItem>
                        <SelectItem value="sibling">Sibling</SelectItem>
                        <SelectItem value="child">Child</SelectItem>
                        <SelectItem value="friend">Friend</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="space-y-2">
                <Label>Profile Photo (Optional)</Label>
                <Input 
                  type="file" 
                  accept="image/*" 
                  className="cursor-pointer"
                  data-testid="input-profile-photo"
                />
              </div>
              <DialogFooter className="gap-2 pt-4">
                <Button type="button" variant="outline" onClick={handleClose} data-testid="button-cancel-memorial">
                  Cancel
                </Button>
                <Button type="submit" data-testid="button-continue-step2">
                  Continue
                </Button>
              </DialogFooter>
            </form>
          </Form>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4">
              <Card
                className={cn(
                  "cursor-pointer transition-all hover-elevate",
                  memorialType === "standard" && "ring-2 ring-primary"
                )}
                onClick={() => setMemorialType("standard")}
                data-testid="card-standard-memorial"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                      <Heart className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">Standard Memorial</h3>
                        <Badge variant="secondary">Free</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        A beautiful page with timeline, gallery, biography, and tributes.
                      </p>
                    </div>
                    {memorialType === "standard" && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card
                className={cn(
                  "cursor-pointer transition-all hover-elevate",
                  memorialType === "premium" && "ring-2 ring-primary"
                )}
                onClick={() => setMemorialType("premium")}
                data-testid="card-premium-memorial"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                      <Crown className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">Family Vault Memorial</h3>
                        <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                          Premium
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Full-featured memorial with private family access + unlimited AI tools.
                      </p>
                    </div>
                    {memorialType === "premium" && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <DialogFooter className="gap-2 pt-4">
              <Button variant="outline" onClick={() => setStep(1)} disabled={isLoading} data-testid="button-back-step1">
                Back
              </Button>
              <Button onClick={handleCreateMemorial} disabled={isLoading} data-testid="button-create-memorial-final">
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Creating...
                  </>
                ) : (
                  "Create Memorial"
                )}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
