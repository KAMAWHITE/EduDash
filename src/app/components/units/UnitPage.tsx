import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { UnitContent } from "./UnitContent";
import { vocabularyData } from "../../data/vocabulary-complete";

export function UnitPage() {
  const params = useParams();
  const unitId = Number(params.unitId);
  const unitExists = vocabularyData.some(u => u.id === unitId);

  if (!unitExists) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Unit not found</CardTitle>
          <CardDescription>This learning unit does not exist.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Button variant="outline" asChild className="group border-primary/20 text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm">
          <Link to="/units" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Units</span>
          </Link>
        </Button>
      </div>
      <UnitContent unitId={unitId} />
    </div>
  );
}
