import { useParams, Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Loader2,
  ChevronRight,
  AlertTriangle,
  Thermometer,
  Activity,
  DollarSign,
  Wrench,
  MapPin,
} from "lucide-react";

const severityColors: Record<string, string> = {
  low: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  medium: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  high: "bg-red-500/10 text-red-600 border-red-500/20",
  critical: "bg-red-700/10 text-red-700 border-red-700/20",
};

export default function ProblemDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: problem, isLoading } = trpc.problem.getById.useQuery(
    { id: Number(id) },
    { enabled: !!id }
  );

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <AlertTriangle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Problem not found</h2>
        <Link to="/problems">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Problems
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <Link to="/problems" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Problems
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <Badge variant="outline" className={severityColors[problem.severity]}>
              {problem.severity} severity
            </Badge>
            <h1 className="text-3xl font-bold mt-3">{problem.name}</h1>
            <p className="text-muted-foreground mt-3 leading-relaxed">{problem.description}</p>
          </div>

          {/* Symptoms */}
          {problem.symptoms && (problem.symptoms as string[]).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Activity className="h-4 w-4" /> Common Symptoms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {(problem.symptoms as string[]).map((symptom, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Affected Systems */}
          {problem.affectedSystems && (problem.affectedSystems as string[]).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Thermometer className="h-4 w-4" /> Affected Systems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {(problem.affectedSystems as string[]).map((system) => (
                    <Badge key={system} variant="secondary">
                      {system}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Related Parts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Wrench className="h-4 w-4" /> Parts You May Need
              </CardTitle>
            </CardHeader>
            <CardContent>
              {problem.parts.length === 0 ? (
                <p className="text-sm text-muted-foreground">No parts mapped for this problem yet.</p>
              ) : (
                <div className="space-y-2">
                  {problem.parts.map((part) => (
                    <Link to={`/parts/${part.id}`} key={part.id}>
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors group">
                        <div>
                          <p className="font-medium text-sm group-hover:text-primary transition-colors">
                            {part.name}
                          </p>
                          <p className="text-xs text-muted-foreground">{part.partNumber}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="secondary" className="text-xs">{part.category?.name}</Badge>
                          <span className="font-bold text-primary text-sm">${part.price}</span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {problem.estimatedCost && (
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <DollarSign className="mx-auto h-8 w-8 mb-2 opacity-80" />
                <p className="text-sm opacity-80">Estimated Repair Cost</p>
                <p className="text-2xl font-bold mt-1">{problem.estimatedCost}</p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="p-4 space-y-3">
              <Link to={`/stores`} className="block">
                <Button className="w-full">
                  <MapPin className="mr-2 h-4 w-4" />
                  Find Stores
                </Button>
              </Link>
              <Link to="/parts" className="block">
                <Button variant="outline" className="w-full">
                  <Wrench className="mr-2 h-4 w-4" />
                  Browse All Parts
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-2">Severity Level</h3>
              <Badge variant="outline" className={severityColors[problem.severity]}>
                {problem.severity.charAt(0).toUpperCase() + problem.severity.slice(1)}
              </Badge>
              <p className="text-xs text-muted-foreground mt-2">
                {problem.severity === "critical"
                  ? "Immediate attention required. Driving with this problem may cause further damage."
                  : problem.severity === "high"
                  ? "Should be addressed soon to prevent further complications."
                  : problem.severity === "medium"
                  ? "Can be scheduled for repair within a reasonable timeframe."
                  : "Minor issue that can be addressed during regular maintenance."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
