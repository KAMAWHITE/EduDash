import { Link } from "react-router";
import { ArrowRight, BrainCircuit } from "lucide-react";
import { vocabularyData } from "../../data/vocabulary-complete";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export function TestsOverview() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <Badge variant="outline" className="bg-card/40 transition-colors duration-300">Tests Section</Badge>
        </div>
        <h1 className="text-3xl font-bold">Practice Tests for Every Unit</h1>
        <p className="max-w-3xl text-muted-foreground">
          Open any unit test and match vocabulary definitions with the correct words.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {vocabularyData.map((unit) => (
          <Card key={unit.id} className="border-white/20 bg-card shadow-lg hover:shadow-xl hover:border-white transition-all duration-300 group">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-none">Unit {unit.id}</Badge>
                <span className="text-sm text-white/80 font-medium">
                  {Math.min(unit.partA.length + unit.partB.length, 10)} questions
                </span>
              </div>
              <CardTitle className="text-xl text-white font-bold">{unit.title}</CardTitle>
              <CardDescription className="text-white/85">
                Test your vocabulary from this unit in a separate quiz page.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-white text-primary hover:bg-white/90 shadow-md">
                <Link to={`/tests/${unit.id}`}>
                  Start Test
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
