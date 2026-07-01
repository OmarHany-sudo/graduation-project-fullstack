import { useParams, Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthContext } from "@/components/AuthProvider";
import { toast } from "sonner";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Package,
  Loader2,
  ExternalLink,
  DollarSign,
  Hash,
  Wrench,
} from "lucide-react";

export default function PartDetail() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuthContext();
  const utils = trpc.useUtils();

  const { data: part, isLoading } = trpc.part.getById.useQuery(
    { id: Number(id) },
    { enabled: !!id }
  );

  const { data: isFavorited } = trpc.favorite.isFavorited.useQuery(
    { partId: Number(id) },
    { enabled: isAuthenticated && !!id }
  );

  const addFavorite = trpc.favorite.add.useMutation({
    onSuccess: () => {
      utils.favorite.isFavorited.invalidate({ partId: Number(id) });
      toast.success("Added to favorites");
    },
  });

  const removeFavorite = trpc.favorite.remove.useMutation({
    onSuccess: () => {
      utils.favorite.isFavorited.invalidate({ partId: Number(id) });
      toast.success("Removed from favorites");
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!part) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Part not found</h2>
        <Link to="/parts">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Parts
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <Link to="/parts" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Parts
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge className="mb-2">{part.category?.name}</Badge>
                <h1 className="text-3xl font-bold">{part.name}</h1>
              </div>
              {isAuthenticated && (
                <Button
                  variant={isFavorited ? "default" : "outline"}
                  size="icon"
                  onClick={() =>
                    isFavorited
                      ? removeFavorite.mutate({ partId: part.id })
                      : addFavorite.mutate({ partId: part.id })
                  }
                >
                  <Heart className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`} />
                </Button>
              )}
            </div>
            <p className="text-muted-foreground mt-3">{part.description}</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Hash className="h-4 w-4" /> Part Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">Part Number</span>
                  <p className="font-mono font-medium">{part.partNumber}</p>
                </div>
                {part.oemNumber && (
                  <div>
                    <span className="text-sm text-muted-foreground">OEM Number</span>
                    <p className="font-mono font-medium">{part.oemNumber}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Availability */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Store Availability
              </CardTitle>
            </CardHeader>
            <CardContent>
              {part.inventory.length === 0 ? (
                <p className="text-sm text-muted-foreground">No stores currently have this part in stock.</p>
              ) : (
                <div className="space-y-3">
                  {part.inventory.slice(0, 5).map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div>
                        <p className="font-medium text-sm">{inv.supplierName}</p>
                        <p className="text-xs text-muted-foreground">Qty: {inv.quantity}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-primary">${inv.price}</span>
                        <Link to={`/stores?partId=${part.id}`}>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6 text-center">
              <DollarSign className="mx-auto h-8 w-8 mb-2 opacity-80" />
              <p className="text-3xl font-bold">${part.price}</p>
              <p className="text-sm opacity-80 mt-1">Average market price</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-3">
              <Link to={`/stores?partId=${part.id}`} className="block">
                <Button className="w-full">
                  <MapPin className="mr-2 h-4 w-4" />
                  Find Nearby Stores
                </Button>
              </Link>
              <Link to={`/problems`} className="block">
                <Button variant="outline" className="w-full">
                  <Wrench className="mr-2 h-4 w-4" />
                  Related Problems
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Category</h3>
              <Link to={`/parts?categoryId=${part.categoryId}`}>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary/20">
                  {part.category?.name}
                </Badge>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
