import { useParams, Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Star,
  Clock,
  Loader2,
  Store,
  Package,
  Navigation,
} from "lucide-react";

export default function StoreDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: store, isLoading } = trpc.supplier.getById.useQuery(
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

  if (!store) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Store className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Store not found</h2>
        <Link to="/stores">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stores
          </Button>
        </Link>
      </div>
    );
  }

  const openingHours = store.openingHours as Record<string, string> | null;
  const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const dayNames: Record<string, string> = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
  };

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <Link to="/stores" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Stores
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold">{store.name}</h1>
                <p className="text-muted-foreground mt-1 flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {store.address}, {store.city}
                </p>
              </div>
              {store.rating && (
                <Badge variant="secondary" className="text-base px-3 py-1">
                  <Star className="mr-1 h-4 w-4 text-yellow-500" />
                  {store.rating}
                </Badge>
              )}
            </div>
          </div>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {store.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{store.phone}</span>
                </div>
              )}
              {store.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{store.email}</span>
                </div>
              )}
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{store.address}, {store.city}</span>
              </div>
            </CardContent>
          </Card>

          {/* Opening Hours */}
          {openingHours && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="h-4 w-4" /> Opening Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1.5">
                  {days.map((day) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{dayNames[day]}</span>
                      <span className="font-medium">
                        {openingHours[day] || "Closed"}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Inventory */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Package className="h-4 w-4" /> Available Parts ({store.inventory.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {store.inventory.length === 0 ? (
                <p className="text-sm text-muted-foreground">No inventory data available.</p>
              ) : (
                <div className="space-y-2">
                  {store.inventory.slice(0, 10).map((inv) => (
                    <Link to={`/parts/${inv.partId}`} key={inv.id}>
                      <div className="flex items-center justify-between p-2 rounded hover:bg-accent transition-colors group">
                        <div>
                          <p className="text-sm font-medium group-hover:text-primary transition-colors">
                            {inv.partName}
                          </p>
                          <p className="text-xs text-muted-foreground">{inv.partNumber}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="text-xs">Qty: {inv.quantity}</Badge>
                          <span className="font-bold text-primary text-sm">${inv.price}</span>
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
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6 text-center">
              <Store className="mx-auto h-8 w-8 mb-2 opacity-80" />
              <p className="text-lg font-bold">{store.name}</p>
              <p className="text-sm opacity-80 mt-1">{store.city}</p>
              {store.rating && (
                <div className="flex items-center justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(Number(store.rating))
                          ? "text-yellow-400 fill-yellow-400"
                          : "opacity-30"
                      }`}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-3">
              <a
                href={`https://www.google.com/maps?q=${store.latitude},${store.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full">
                  <Navigation className="mr-2 h-4 w-4" />
                  Open in Google Maps
                </Button>
              </a>
              <Link to="/parts" className="block">
                <Button variant="outline" className="w-full">
                  <Package className="mr-2 h-4 w-4" />
                  Browse Parts
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-2">Location</h3>
              <p className="text-xs text-muted-foreground">
                Lat: {store.latitude}<br />
                Lng: {store.longitude}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
