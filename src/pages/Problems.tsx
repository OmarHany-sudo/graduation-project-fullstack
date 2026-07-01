import { useState } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  ChevronRight,
  Loader2,
  AlertTriangle,
  Thermometer,
  Disc,
  Zap,
  Droplets,
  Navigation,
  Fuel,
  Car,
  Activity,
  Settings,
  Wind,
} from "lucide-react";

const severityConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  low: { color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20", icon: <Activity className="h-4 w-4" /> },
  medium: { color: "bg-orange-500/10 text-orange-600 border-orange-500/20", icon: <AlertTriangle className="h-4 w-4" /> },
  high: { color: "bg-red-500/10 text-red-600 border-red-500/20", icon: <Thermometer className="h-4 w-4" /> },
  critical: { color: "bg-red-700/10 text-red-700 border-red-700/20", icon: <Thermometer className="h-4 w-4" /> },
};

const systemIcons: Record<string, React.ReactNode> = {
  Engine: <Settings className="h-3 w-3" />,
  Brakes: <Disc className="h-3 w-3" />,
  Electrical: <Zap className="h-3 w-3" />,
  "Cooling System": <Droplets className="h-3 w-3" />,
  "Fuel System": <Fuel className="h-3 w-3" />,
  Steering: <Navigation className="h-3 w-3" />,
  Transmission: <Car className="h-3 w-3" />,
  Exhaust: <Wind className="h-3 w-3" />,
  Suspension: <Activity className="h-3 w-3" />,
};

export default function Problems() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const { data: problems, isLoading } = trpc.problem.list.useQuery();

  const filtered = problems?.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Common Car Problems</h1>
        <p className="text-muted-foreground mt-1">
          Select a problem to find the spare parts you need to fix it
        </p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search problems..."
          className="pl-10 max-w-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered?.map((problem) => {
            const sev = severityConfig[problem.severity];
            return (
              <Card
                key={problem.id}
                className="cursor-pointer hover:border-primary/50 hover:shadow-md transition-all group"
                onClick={() => navigate(`/problems/${problem.id}`)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className={sev?.color}>
                          <span className="flex items-center gap-1">
                            {sev?.icon}
                            {problem.severity}
                          </span>
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-base group-hover:text-primary transition-colors">
                        {problem.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {problem.description}
                      </p>

                      {problem.affectedSystems && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {(problem.affectedSystems as string[]).slice(0, 3).map((system) => (
                            <Badge key={system} variant="secondary" className="text-xs flex items-center gap-1">
                              {systemIcons[system] || <Activity className="h-3 w-3" />}
                              {system}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {problem.estimatedCost && (
                        <p className="text-xs text-muted-foreground mt-2">
                          Est. cost: {problem.estimatedCost}
                        </p>
                      )}
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
