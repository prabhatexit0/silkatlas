import { Suspense, type JSX } from "react";
import type { Location } from "../data/locations";
import { WikipediaContent } from "./WikipediaContent";

interface ContextSidebarProps {
  location: Location | null;
  onClose: () => void;
  onZoom: (lat: number, lon: number) => void;
}

export function ContextSidebar({
  location,
  onClose,
  onZoom,
}: ContextSidebarProps): JSX.Element | null {
  if (!location) return null;

  return (
    <div
      className="fixed top-0 right-0 h-full w-full sm:w-96 z-40
        bg-parchment/95 backdrop-blur-md border-l border-gold/30
        shadow-2xl overflow-y-auto
        animate-[slideIn_0.3s_ease-out]"
    >
      <div className="sticky top-0 bg-parchment/95 backdrop-blur-sm border-b border-gold/20 px-6 py-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-ink">
          {location.name}
        </h2>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg
            hover:bg-ink/10 transition-colors text-ink-light cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="px-6 py-5 space-y-5">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-gold font-sans font-semibold">
            Modern Name
          </p>
          <p className="font-body text-lg text-ink">{location.modern_name}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-gold font-sans font-semibold">
            Coordinates
          </p>
          <p className="font-body text-sm text-ink-light">
            {location.lat.toFixed(3)}°N, {location.lon.toFixed(3)}°E
          </p>
        </div>

        <button
          onClick={() => onZoom(location.lat, location.lon)}
          className="w-full py-2.5 bg-gold/90 hover:bg-gold text-parchment
            font-serif font-semibold rounded-xl transition-colors
            shadow-md hover:shadow-lg cursor-pointer"
        >
          Zoom to Location
        </button>

        <div className="border-t border-gold/20 pt-4">
          <p className="text-xs uppercase tracking-wider text-gold font-sans font-semibold mb-3">
            From Wikipedia
          </p>
          <Suspense
            fallback={
              <div className="space-y-2 animate-pulse">
                <div className="h-3 bg-gold/10 rounded w-full" />
                <div className="h-3 bg-gold/10 rounded w-5/6" />
                <div className="h-3 bg-gold/10 rounded w-4/6" />
                <div className="h-3 bg-gold/10 rounded w-full" />
                <div className="h-3 bg-gold/10 rounded w-3/6" />
              </div>
            }
          >
            <WikipediaContent cityName={location.name} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
