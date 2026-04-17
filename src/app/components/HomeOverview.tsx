import { Link } from "react-router";
import { ArrowRight, BookOpen, BrainCircuit, LayoutGrid } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const homeLinks = [
  {
    path: "/units",
    title: "Units",
    description: "Open all vocabulary units and study each lesson separately.",
    icon: LayoutGrid,
    action: "Open Units",
  },
  {
    path: "/tests",
    title: "Tests",
    description: "Practice each unit with separate tests and check your score.",
    icon: BrainCircuit,
    action: "Open Tests",
  },
];

export function HomeOverview() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-primary/5 via-background to-secondary/20 p-6 shadow-xl sm:p-8 lg:p-10 transition-all duration-300">
        <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-primary/5 blur-2xl" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_center,var(--color-primary-foreground),transparent_68%)] opacity-20" />

        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative z-10 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-3 rounded-full border border-primary/15 bg-card/80 px-4 py-2 text-sm shadow-sm backdrop-blur transition-all duration-300">
                <BookOpen className="h-5 w-5 text-primary" />
                Oxford Word Skills
              </div>
              <Badge variant="outline" className="bg-card/60">Intermediate</Badge>
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl text-foreground">
                Oxford Word Skills Intermediate.
                <br />
                Vocabulary for English Learning
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Continue to the next screen and choose whether you want to open the learning units or the practice tests.
              </p>
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-sm">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card/40 p-3 shadow-2xl backdrop-blur-xl transition-all duration-300">
              <img
                src="/oxford-word-skills-intermediate.jpg"
                alt="Oxford Word Skills Intermediate book cover"
                className="block h-full w-full rounded-[1.4rem] object-cover shadow-2xl dark:opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {homeLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.path} className="border-white/20 bg-card shadow-xl hover:shadow-2xl transition-all duration-300 group">
              <CardHeader>
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl text-white font-bold">{item.title}</CardTitle>
                <CardDescription className="text-base text-white/90">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full bg-white text-primary hover:bg-white/90 shadow-md">
                  <Link to={item.path}>
                    {item.action}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
