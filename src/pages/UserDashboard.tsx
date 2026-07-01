import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuthContext } from "@/components/AuthProvider";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  User,
  Heart,
  Clock,
  Settings,
  Loader2,
  Trash2,
  Search,
  MapPin,
  Shield,
} from "lucide-react";

export default function UserDashboard() {
  const { user, isLoading, isAdmin } = useAuthContext();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [location, setLocation] = useState("");

  const { data: favorites, isLoading: favLoading } = trpc.favorite.list.useQuery(undefined, {
    enabled: !!user,
  });

  const { data: searchHistory, isLoading: histLoading } = trpc.search.history.useQuery(undefined, {
    enabled: !!user,
  });

  const utils = trpc.useUtils();

  const updateProfile = trpc.user.updateProfile.useMutation({
    onSuccess: () => {
      toast.success("Profile updated");
      utils.user.me.invalidate();
    },
  });

  const removeFavorite = trpc.favorite.remove.useMutation({
    onSuccess: () => {
      utils.favorite.list.invalidate();
      toast.success("Removed from favorites");
    },
  });

  const clearHistory = trpc.search.clearHistory.useMutation({
    onSuccess: () => {
      utils.search.history.invalidate();
      toast.success("Search history cleared");
    },
  });

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate({ name, location: location || undefined });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <User className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Please login first</h2>
        <Button className="mt-4" onClick={() => navigate("/login")}>
          Login
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
                <User className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-xl font-bold">{user.name || "User"}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <Badge variant={isAdmin ? "default" : "secondary"} className="mt-2">
                {isAdmin ? (
                  <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> Admin</span>
                ) : (
                  "Member"
                )}
              </Badge>
              {isAdmin && (
                <Button className="w-full mt-4" size="sm" onClick={() => navigate("/admin")}>
                  <Shield className="mr-2 h-4 w-4" />
                  Admin Panel
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="favorites">
            <TabsList className="mb-4">
              <TabsTrigger value="favorites">
                <Heart className="mr-2 h-4 w-4" /> Favorites
              </TabsTrigger>
              <TabsTrigger value="history">
                <Clock className="mr-2 h-4 w-4" /> History
              </TabsTrigger>
              <TabsTrigger value="settings">
                <Settings className="mr-2 h-4 w-4" /> Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="favorites">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center justify-between">
                    <span>Favorite Parts ({favorites?.length ?? 0})</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {favLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    </div>
                  ) : favorites?.length === 0 ? (
                    <div className="text-center py-8">
                      <Heart className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                      <p className="text-muted-foreground">No favorites yet</p>
                      <Link to="/parts">
                        <Button variant="outline" size="sm" className="mt-3">
                          Browse Parts
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {favorites?.map((part) => (
                        <div key={part.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors group">
                          <Link to={`/parts/${part.id}`} className="flex-1 min-w-0">
                            <div className="flex items-center gap-3">
                              <div>
                                <p className="font-medium text-sm group-hover:text-primary transition-colors">
                                  {part.name}
                                </p>
                                <p className="text-xs text-muted-foreground">{part.partNumber}</p>
                              </div>
                            </div>
                          </Link>
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="text-xs">{part.category?.name}</Badge>
                            <span className="font-bold text-primary text-sm">${part.price}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive"
                              onClick={() => removeFavorite.mutate({ partId: part.id })}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center justify-between">
                    <span>Search History</span>
                    {searchHistory && searchHistory.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => clearHistory.mutate()}
                        className="text-destructive"
                      >
                        <Trash2 className="mr-1 h-4 w-4" /> Clear
                      </Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {histLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    </div>
                  ) : searchHistory?.length === 0 ? (
                    <div className="text-center py-8">
                      <Search className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                      <p className="text-muted-foreground">No search history</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {searchHistory?.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="text-xs capitalize">{item.searchType}</Badge>
                            <span className="text-sm">{item.query}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Profile Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Display Name</label>
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          className="pl-10"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="Your city"
                        />
                      </div>
                    </div>
                    <Button type="submit" disabled={updateProfile.isPending}>
                      {updateProfile.isPending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : null}
                      Save Changes
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
