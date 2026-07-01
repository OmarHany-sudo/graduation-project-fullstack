import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Phone,
  Star,
  Loader2,
  Navigation,
  ChevronRight,
  Store,
  Crosshair,
} from "lucide-react";

// Dynamically import Leaflet to avoid SSR issues
function MapView({ stores, userLocation }: { stores: Array<{ id: number; name: string; latitude: string; longitude: string; distance?: number }>; userLocation: { lat: number; lng: number } | null }) {
  const [leaflet, setLeaflet] = useState<typeof import("leaflet") | null>(null);
  const [LComponents, setLComponents] = useState<typeof import("react-leaflet") | null>(null);

  useEffect(() => {
    Promise.all([import("leaflet"), import("react-leaflet")]).then(([L, RL]) => {
      setLeaflet(L.default || L);
      setLComponents(RL);
    });
  }, []);

  if (!leaflet || !LComponents) {
    return (
      <div className="h-full min-h-[400px] bg-muted rounded-lg flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = LComponents;
  const L = leaflet;

  const center = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [30.0444, 31.2357]; // Default to Cairo

  const customIcon = new L.Icon({
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  const userIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  return (
    <MapContainer
      center={center as [number, number]}
      zoom={12}
      style={{ height: "100%", minHeight: "400px", borderRadius: "0.5rem" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
          <Popup>Your Location</Popup>
        </Marker>
      )}
      {stores.map((store) => (
        <Marker
          key={store.id}
          position={[parseFloat(store.latitude), parseFloat(store.longitude)]}
          icon={customIcon}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{store.name}</p>
              {store.distance !== undefined && (
                <p className="text-muted-foreground">{store.distance} km away</p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default function Stores() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState("");
  const [radius] = useState(10);

  const partId = searchParams.get("partId") ? Number(searchParams.get("partId")) : undefined;

  const { data: nearbyStores, isLoading: nearbyLoading } = trpc.supplier.nearby.useQuery(
    {
      lat: userLocation?.lat ?? 30.0444,
      lng: userLocation?.lng ?? 31.2357,
      radius,
      partId,
    },
    { enabled: true }
  );

  const { data: allStores } = trpc.supplier.list.useQuery(
    { query: search || undefined, limit: 50 }
  );

  const stores = nearbyStores ?? allStores?.suppliers ?? [];

  const detectLocation = () => {
    setLocationError("");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          setLocationError("Could not access location. Using default.");
          setUserLocation({ lat: 30.0444, lng: 31.2357 });
        }
      );
    } else {
      setLocationError("Geolocation not supported.");
    }
  };

  useEffect(() => {
    detectLocation();
  }, []);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Find Stores</h1>
        <p className="text-muted-foreground mt-1">
          Locate spare parts stores near you
        </p>
      </div>

      {/* Search & Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search stores by name or address..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" onClick={detectLocation}>
          <Crosshair className="mr-2 h-4 w-4" />
          My Location
        </Button>
      </div>

      {locationError && (
        <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-md text-sm text-yellow-700">
          {locationError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card className="h-full overflow-hidden">
            <div className="h-full min-h-[400px]">
              <MapView stores={stores.map((s: { id: number; name: string; latitude: string | number; longitude: string | number; distance?: number }) => ({ ...s, latitude: String(s.latitude), longitude: String(s.longitude) }))} userLocation={userLocation} />
            </div>
          </Card>
        </div>

        {/* Store List */}
        <div className="space-y-3 max-h-[600px] overflow-y-auto">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
            {stores.length} Store{stores.length !== 1 ? "s" : ""} Found
          </h3>

          {nearbyLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : stores.length === 0 ? (
            <div className="text-center py-8">
              <Store className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">No stores found</p>
            </div>
          ) : (
            stores.map((store: { id: number; name: string; address: string; city: string; phone?: string | null; rating?: string | number | null; distance?: number; openingHours?: Record<string, string> | null; isActive?: boolean | null }) => (
              <Link to={`/stores/${store.id}`} key={store.id}>
                <Card className="hover:border-primary/50 transition-colors group cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                          {store.name}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {store.address}
                        </p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {store.distance !== undefined && (
                            <Badge variant="secondary" className="text-xs">
                              <Navigation className="mr-1 h-3 w-3" />
                              {store.distance} km
                            </Badge>
                          )}
                          {store.rating && (
                            <Badge variant="outline" className="text-xs">
                              <Star className="mr-1 h-3 w-3" />
                              {store.rating}
                            </Badge>
                          )}
                        </div>
                        {store.phone && (
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <Phone className="h-3 w-3" /> {store.phone}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
