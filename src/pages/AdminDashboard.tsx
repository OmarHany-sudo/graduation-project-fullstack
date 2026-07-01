import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthContext } from "@/components/AuthProvider";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Shield,
  Users,
  Package,
  Store,
  AlertTriangle,
  BarChart3,
  Loader2,
  Trash2,
  Search,
} from "lucide-react";

function StatCard({ title, value, icon }: { title: string; value: number | string; icon: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-5 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 shrink-0">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  const { isAdmin, isLoading } = useAuthContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  const { data: stats } = trpc.dashboard.stats.useQuery(undefined, { enabled: isAdmin });
  const { data: partsData, refetch: refetchParts } = trpc.part.search.useQuery(
    { query: search || undefined, limit: 20 },
    { enabled: isAdmin }
  );
  const { data: problemsData, refetch: refetchProblems } = trpc.problem.list.useQuery(undefined, { enabled: isAdmin });
  const { data: storesData, refetch: refetchStores } = trpc.supplier.list.useQuery(
    { query: search || undefined, limit: 20 },
    { enabled: isAdmin }
  );
  const { data: usersData, refetch: refetchUsers } = trpc.user.list.useQuery(
    { search: search || undefined, limit: 20 },
    { enabled: isAdmin }
  );

  const deletePart = trpc.part.delete.useMutation({
    onSuccess: () => { refetchParts(); toast.success("Part deleted"); },
  });
  const deleteProblem = trpc.problem.delete.useMutation({
    onSuccess: () => { refetchProblems(); toast.success("Problem deleted"); },
  });
  const deleteStore = trpc.supplier.delete.useMutation({
    onSuccess: () => { refetchStores(); toast.success("Store deleted"); },
  });
  const updateUserRole = trpc.user.updateRole.useMutation({
    onSuccess: () => { refetchUsers(); toast.success("Role updated"); },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Shield className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Access Denied</h2>
        <p className="text-muted-foreground mt-1">Admin privileges required</p>
        <Button className="mt-4" onClick={() => navigate("/")}>
          Go Home
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="h-8 w-8" /> Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">Manage your application data</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6 flex flex-wrap h-auto">
          <TabsTrigger value="overview">
            <BarChart3 className="mr-2 h-4 w-4" /> Overview
          </TabsTrigger>
          <TabsTrigger value="parts">
            <Package className="mr-2 h-4 w-4" /> Parts
          </TabsTrigger>
          <TabsTrigger value="problems">
            <AlertTriangle className="mr-2 h-4 w-4" /> Problems
          </TabsTrigger>
          <TabsTrigger value="stores">
            <Store className="mr-2 h-4 w-4" /> Stores
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="mr-2 h-4 w-4" /> Users
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard title="Total Parts" value={stats?.totalParts ?? 0} icon={<Package className="h-6 w-6 text-primary" />} />
            <StatCard title="Stores" value={stats?.totalStores ?? 0} icon={<Store className="h-6 w-6 text-primary" />} />
            <StatCard title="Users" value={stats?.totalUsers ?? 0} icon={<Users className="h-6 w-6 text-primary" />} />
            <StatCard title="Problems" value={stats?.totalProblems ?? 0} icon={<AlertTriangle className="h-6 w-6 text-primary" />} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Car Makes" value={stats?.totalMakes ?? 0} icon={<Package className="h-6 w-6 text-primary" />} />
            <StatCard title="Car Models" value={stats?.totalModels ?? 0} icon={<Package className="h-6 w-6 text-primary" />} />
            <StatCard title="Categories" value={stats?.totalCategories ?? 0} icon={<Package className="h-6 w-6 text-primary" />} />
            <StatCard title="Inventory" value={stats?.totalInventoryItems ?? 0} icon={<Package className="h-6 w-6 text-primary" />} />
          </div>
        </TabsContent>

        <TabsContent value="parts">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle>Spare Parts ({partsData?.total ?? 0})</CardTitle>
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-10"
                  placeholder="Search parts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-medium">Name</th>
                      <th className="text-left py-3 px-2 font-medium">Part Number</th>
                      <th className="text-left py-3 px-2 font-medium">Category</th>
                      <th className="text-left py-3 px-2 font-medium">Price</th>
                      <th className="text-right py-3 px-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {partsData?.parts.map((part) => (
                      <tr key={part.id} className="border-b hover:bg-accent/50">
                        <td className="py-3 px-2 font-medium">{part.name}</td>
                        <td className="py-3 px-2 font-mono text-muted-foreground">{part.partNumber}</td>
                        <td className="py-3 px-2">
                          <Badge variant="secondary" className="text-xs">{part.category?.name}</Badge>
                        </td>
                        <td className="py-3 px-2 font-bold text-primary">${part.price}</td>
                        <td className="py-3 px-2 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => { if (confirm("Delete this part?")) deletePart.mutate({ id: part.id }); }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="problems">
          <Card>
            <CardHeader>
              <CardTitle>Problems ({problemsData?.length ?? 0})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-medium">Name</th>
                      <th className="text-left py-3 px-2 font-medium">Severity</th>
                      <th className="text-left py-3 px-2 font-medium">Systems</th>
                      <th className="text-left py-3 px-2 font-medium">Est. Cost</th>
                      <th className="text-right py-3 px-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {problemsData?.map((problem) => (
                      <tr key={problem.id} className="border-b hover:bg-accent/50">
                        <td className="py-3 px-2 font-medium">{problem.name}</td>
                        <td className="py-3 px-2">
                          <Badge variant="outline" className={
                            problem.severity === "critical" ? "bg-red-500/10 text-red-600" :
                            problem.severity === "high" ? "bg-red-400/10 text-red-500" :
                            problem.severity === "medium" ? "bg-orange-500/10 text-orange-600" :
                            "bg-yellow-500/10 text-yellow-600"
                          }>
                            {problem.severity}
                          </Badge>
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex flex-wrap gap-1">
                            {(problem.affectedSystems as string[] | null)?.slice(0, 2).map((s) => (
                              <span key={s} className="text-xs text-muted-foreground">{s}</span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-2 text-muted-foreground">{problem.estimatedCost}</td>
                        <td className="py-3 px-2 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => { if (confirm("Delete this problem?")) deleteProblem.mutate({ id: problem.id }); }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stores">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle>Stores ({storesData?.total ?? 0})</CardTitle>
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-10"
                  placeholder="Search stores..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-medium">Name</th>
                      <th className="text-left py-3 px-2 font-medium">City</th>
                      <th className="text-left py-3 px-2 font-medium">Rating</th>
                      <th className="text-left py-3 px-2 font-medium">Status</th>
                      <th className="text-right py-3 px-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {storesData?.suppliers.map((store) => (
                      <tr key={store.id} className="border-b hover:bg-accent/50">
                        <td className="py-3 px-2 font-medium">{store.name}</td>
                        <td className="py-3 px-2 text-muted-foreground">{store.city}</td>
                        <td className="py-3 px-2">
                          {store.rating ? (
                            <span className="flex items-center gap-1">
                              <span className="text-yellow-500">★</span> {store.rating}
                            </span>
                          ) : "-"}
                        </td>
                        <td className="py-3 px-2">
                          <Badge variant={store.isActive ? "default" : "secondary"} className="text-xs">
                            {store.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => { if (confirm("Delete this store?")) deleteStore.mutate({ id: store.id }); }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle>Users ({usersData?.total ?? 0})</CardTitle>
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-10"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-medium">Name</th>
                      <th className="text-left py-3 px-2 font-medium">Email</th>
                      <th className="text-left py-3 px-2 font-medium">Role</th>
                      <th className="text-left py-3 px-2 font-medium">Joined</th>
                      <th className="text-right py-3 px-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersData?.users.map((u) => (
                      <tr key={u.id} className="border-b hover:bg-accent/50">
                        <td className="py-3 px-2 font-medium">{u.name || "-"}</td>
                        <td className="py-3 px-2 text-muted-foreground">{u.email}</td>
                        <td className="py-3 px-2">
                          <Badge variant={u.role === "admin" ? "default" : "secondary"} className="text-xs">
                            {u.role}
                          </Badge>
                        </td>
                        <td className="py-3 px-2 text-muted-foreground">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}
                        </td>
                        <td className="py-3 px-2 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              updateUserRole.mutate({
                                id: u.id,
                                role: u.role === "admin" ? "user" : "admin",
                              })
                            }
                          >
                            {u.role === "admin" ? "Demote" : "Promote"}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
