import { Link } from "react-router";
import { Wrench, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Wrench className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-base font-bold">
                CarParts<span className="text-primary">Finder</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your one-stop solution for finding the right car spare parts and nearby stores. Built for car owners, drivers, and mechanics.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <nav className="flex flex-col gap-2.5">
              <Link to="/parts" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Search Parts
              </Link>
              <Link to="/problems" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Common Problems
              </Link>
              <Link to="/stores" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Find Stores
              </Link>
              <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Login / Register
              </Link>
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Top Categories</h3>
            <nav className="flex flex-col gap-2.5">
              <Link to="/parts?category=1" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Engine Parts
              </Link>
              <Link to="/parts?category=2" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Brake System
              </Link>
              <Link to="/parts?category=3" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Suspension
              </Link>
              <Link to="/parts?category=4" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Electrical
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Cairo, Egypt</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+20 2 2401 2345</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <span>support@carpartsfinder.eg</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} CarPartsFinder. All rights reserved. Graduation Project - Arab Open University.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">Built with React + tRPC + Drizzle</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
