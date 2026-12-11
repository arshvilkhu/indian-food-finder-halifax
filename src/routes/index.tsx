import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Info, Leaf, MapPin, Search, UtensilsCrossed } from "lucide-react";
import { restaurants, type Restaurant } from "@/data/restaurants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const title = "Indian Food Finder – Halifax";
const desc = "Discover Indian restaurants in Halifax and Dartmouth, Nova Scotia. Educational prototype with fictional sample data.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: desc },
      { property: "og:title", content: title },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const locations = ["All", "Halifax", "Dartmouth"] as const;
const cuisines = ["All", "North Indian", "South Indian", "Mixed Indian"] as const;
const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

function Index() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState<string>("All");
  const [cuisine, setCuisine] = useState<string>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [selected, setSelected] = useState<Restaurant | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return restaurants.filter(
      (r) =>
        (q === "" || r.name.toLowerCase().includes(q)) &&
        (location === "All" || r.city === location) &&
        (cuisine === "All" || r.cuisine === cuisine) &&
        (!vegOnly || r.vegetarianFriendly),
    );
  }, [query, location, cuisine, vegOnly]);

  const reset = () => {
    setQuery("");
    setLocation("All");
    setCuisine("All");
    setVegOnly(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <div className="flex items-center gap-3">
            <UtensilsCrossed className="h-8 w-8 shrink-0" aria-hidden />
            <h1 className="text-2xl font-bold sm:text-4xl">Indian Food Finder – Halifax</h1>
          </div>
          <p className="mt-3 max-w-2xl text-primary-foreground/90">
            Discover Indian restaurants in Halifax and Dartmouth, Nova Scotia.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <div role="note" className="mb-6 flex gap-3 rounded-lg border border-primary/30 bg-accent p-4 text-sm text-accent-foreground">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>
            <strong>Educational prototype:</strong> all restaurants shown are fictional sample data created for a
            college project. They are not real businesses.
          </p>
        </div>

        <section aria-label="Search and filters" className="rounded-lg border bg-card p-4 shadow-xs">
          <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
            <div className="space-y-1.5">
              <Label htmlFor="search">Search by name</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <Input id="search" placeholder="e.g. Dosa" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="location">Location</Label>
              <select id="location" className={selectClass} value={location} onChange={(e) => setLocation(e.target.value)}>
                {locations.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cuisine">Cuisine</Label>
              <select id="cuisine" className={selectClass} value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                {cuisines.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Checkbox id="veg" checked={vegOnly} onCheckedChange={(v) => setVegOnly(v === true)} />
              <Label htmlFor="veg">Vegetarian-friendly only</Label>
            </div>
            <Button variant="outline" onClick={reset}>Reset filters</Button>
          </div>
        </section>

        <p className="mt-6 text-sm font-medium text-muted-foreground" aria-live="polite">
          Showing {results.length} of {restaurants.length} restaurants
        </p>

        {results.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed p-10 text-center">
            <p className="text-lg font-semibold">No restaurants match your filters.</p>
            <p className="mt-1 text-muted-foreground">Try a different search or reset the filters.</p>
            <Button className="mt-4" onClick={reset}>Reset filters</Button>
          </div>
        ) : (
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <li key={r.id} className="flex flex-col rounded-lg border bg-card p-5 shadow-xs transition-shadow hover:shadow-md">
                <h2 className="text-lg font-semibold">{r.name}</h2>
                <div className="mt-2 flex flex-wrap gap-2 text-sm">
                  <span className="inline-flex items-center gap-1 text-muted-foreground"><MapPin className="h-4 w-4" aria-hidden />{r.city}</span>
                  <Badge variant="secondary">{r.cuisine}</Badge>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{r.description}</p>
                <p className={`mt-3 inline-flex items-center gap-1 text-sm font-medium ${r.vegetarianFriendly ? "text-primary" : "text-muted-foreground"}`}>
                  <Leaf className="h-4 w-4" aria-hidden />
                  {r.vegetarianFriendly ? "Vegetarian-friendly" : "Limited vegetarian options"}
                </p>
                <Button className="mt-4" onClick={() => setSelected(r)}>View Details</Button>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Developed by Arshdeep Singh – INFT2100 Final Project
      </footer>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>{selected.city}, Nova Scotia · {selected.cuisine}</DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <p>{selected.description}</p>
                <p><strong>Vegetarian-friendly:</strong> {selected.vegetarianFriendly ? "Yes" : "Limited options"}</p>
                <p><strong>Price range:</strong> {selected.priceRange}</p>
                <p><strong>Ambience:</strong> {selected.ambience}</p>
                <div>
                  <strong>Popular dishes:</strong>
                  <ul className="mt-1 list-disc pl-5">{selected.specialties.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
                <p className="rounded-md bg-muted p-3 text-muted-foreground">
                  This is a fictional sample restaurant. No address or phone number is listed because it is not a real business.
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
