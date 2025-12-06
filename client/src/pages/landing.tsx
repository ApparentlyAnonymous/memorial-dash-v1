import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Sparkles, Users, Shield, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Landing() {
  const features = [
    {
      icon: Heart,
      title: "Beautiful Memorials",
      description: "Create stunning digital memorials with timelines, galleries, and biographies.",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Tools",
      description: "Bring memories to life with AI story generation, photo animation, and more.",
    },
    {
      icon: Users,
      title: "Family Sharing",
      description: "Invite family members to contribute and share in the memorial experience.",
    },
    {
      icon: Shield,
      title: "Private & Secure",
      description: "Control who sees your memorial with privacy settings and password protection.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-semibold">Timeli</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" asChild data-testid="button-sign-in">
              <Link href="/dashboard">Sign In</Link>
            </Button>
            <Button asChild data-testid="button-get-started">
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <div className="flex justify-center mb-8">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                <Heart className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-4xl mx-auto">
              A Place Where Every Memory Lives Forever
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
              Create beautiful digital memorials, preserve cherished stories, and bring loved ones to life with AI-powered tools.
            </p>
            <div className="flex items-center justify-center gap-4 mt-10 flex-wrap">
              <Button size="lg" asChild className="gap-2" data-testid="button-hero-create">
                <Link href="/dashboard">
                  Create a Memorial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-hero-learn">
                <Link href="/dashboard">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-semibold">
                Everything You Need to Honor Their Memory
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                Timeli provides all the tools to create meaningful, lasting tributes.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="hover-elevate transition-all">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Start Preserving Memories Today
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Join thousands of families who trust Timeli to keep their loved ones' memories alive.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild className="gap-2" data-testid="button-cta-create">
                <Link href="/dashboard">
                  Create Your First Memorial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                <Heart className="h-3 w-3 text-primary-foreground" />
              </div>
              <span className="font-display font-semibold">Timeli</span>
            </div>
            <p className="text-sm text-muted-foreground">
              A place where every memory lives forever.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
