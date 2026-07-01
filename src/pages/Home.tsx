import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Wrench,
  MapPin,
  Car,
  AlertTriangle,
  ChevronRight,
  Activity,
  Disc,
  Zap,
  Droplets,
  Navigation,
  Fuel,
  Loader2,
} from "lucide-react";

const severityColors: Record<string, string> = {
  low: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  medium: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  high: "bg-red-500/10 text-red-600 border-red-500/20",
  critical: "bg-red-700/10 text-red-700 border-red-700/20",
};

const categoryIcons: Record<string, React.ReactNode> = {
  Engine: <Wrench className="h-4 w-4" />,
  Brakes: <Disc className="h-4 w-4" />,
  Suspension: <Activity className="h-4 w-4" />,
  Electrical: <Zap className="h-4 w-4" />,
  "Cooling System": <Droplets className="h-4 w-4" />,
  "Fuel System": <Fuel className="h-4 w-4" />,
  Steering: <Navigation className="h-4 w-4" />,
  Transmission: <Car className="h-4 w-4" />,
  default: <Wrench className="h-4 w-4" />,
};

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMake, setSelectedMake] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const { data: makes } = trpc.car.listMakes.useQuery();
  const { data: models } = trpc.car.listModels.useQuery(
    { makeId: selectedMake ? Number(selectedMake) : undefined },
    { enabled: !!selectedMake }
  );
  const { data: featuredParts } = trpc.part.getFeatured.useQuery();
  const { data: problemsData } = trpc.problem.list.useQuery();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("query", searchQuery);
    if (selectedMake) params.set("makeId", selectedMake);
    if (selectedModel) params.set("modelId", selectedModel);
    if (selectedYear) params.set("year", selectedYear);
    navigate(`/parts?${params.toString()}`);
  };

  const handleProblemClick = (id: number) => {
    navigate(`/problems/${id}`);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/5 dark:from-primary/10 dark:via-background dark:to-primary/10 py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="mb-2">
              Arab Open University - Final Year Project
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Find the Right{" "}
              <span className="text-primary">Spare Parts</span>{" "}
              for Your Car
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Search by vehicle make, model, year, or describe your problem. We'll find the parts you need and show you where to buy them nearby.
            </p>

            {/* Search Box */}
            <Card className="mt-8 shadow-lg border-border/60">
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  {/* Quick search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search parts by name, number, or keyword..."
                      className="pl-10 h-12"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                  </div>

                  {/* Vehicle selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Select value={selectedMake} onValueChange={(v) => { setSelectedMake(v); setSelectedModel(""); }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Make" />
                      </SelectTrigger>
                      <SelectContent>
                        {makes?.map((make) => (
                          <SelectItem key={make.id} value={String(make.id)}>
                            {make.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={selectedModel} onValueChange={setSelectedModel} disabled={!selectedMake}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Model" />
                      </SelectTrigger>
                      <SelectContent>
                        {models?.map((model) => (
                          <SelectItem key={model.id} value={String(model.id)}>
                            {model.name} ({model.yearFrom}{model.yearTo ? `-${model.yearTo}` : ""})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Year" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={String(year)}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full h-12 text-base" onClick={handleSearch}>
                    <Search className="mr-2 h-4 w-4" />
                    Search Parts
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            <Card className="group hover:border-primary/50 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Search className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Search by Vehicle</h3>
                <p className="text-sm text-muted-foreground">
                  Find parts compatible with your car's make, model, and year. Filter by category, price, and availability.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <AlertTriangle className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Problem Diagnosis</h3>
                <p className="text-sm text-muted-foreground">
                  Describe your car problem and we'll map it to the spare parts you need to fix it.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Nearby Stores</h3>
                <p className="text-sm text-muted-foreground">
                  Find stores near you that stock the parts you need, with real-time availability and pricing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Common Car Problems</h2>
              <p className="text-muted-foreground mt-1">Select a problem to find the parts you need</p>
            </div>
            <Link to="/problems">
              <Button variant="ghost" className="gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {problemsData?.slice(0, 6).map((problem) => (
              <Card
                key={problem.id}
                className="cursor-pointer hover:border-primary/50 hover:shadow-md transition-all group"
                onClick={() => handleProblemClick(problem.id)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold group-hover:text-primary transition-colors truncate">
                        {problem.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {problem.description}
                      </p>
                      <div className="flex items-center gap-2 mt-3 flex-wrap">
                        <Badge variant="outline" className={severityColors[problem.severity]}>
                          {problem.severity}
                        </Badge>
                        {problem.estimatedCost && (
                          <span className="text-xs text-muted-foreground">
                            {problem.estimatedCost}
                          </span>
                        )}
                      </div>
                      {problem.affectedSystems && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {(problem.affectedSystems as string[]).slice(0, 2).map((system) => (
                            <Badge key={system} variant="secondary" className="text-xs">
                              {system}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
            {!problemsData && (
              <div className="col-span-full flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Parts */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Featured Parts</h2>
              <p className="text-muted-foreground mt-1">Popular spare parts in our catalog</p>
            </div>
            <Link to="/parts">
              <Button variant="ghost" className="gap-1">
                Browse All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredParts?.map((part) => (
              <Link to={`/parts/${part.id}`} key={part.id}>
                <Card className="h-full hover:border-primary/50 hover:shadow-md transition-all group">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                        {categoryIcons[part.category?.name ?? "default"] || categoryIcons.default}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {part.category?.name}
                      </Badge>
                    </div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-1">
                      {part.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                      {part.partNumber}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-primary">
                        ${part.price}
                      </span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
            {!featuredParts && (
              <div className="col-span-full flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Can't find what you need?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
            Browse our complete catalog of over 100+ spare parts from top manufacturers. Use our advanced filters to narrow down your search.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" variant="secondary" onClick={() => navigate("/parts")}>
              Browse All Parts
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 hover:bg-primary-foreground/10" onClick={() => navigate("/stores")}>
              Find Nearby Stores
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
