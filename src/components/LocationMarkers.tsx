import { Marker } from "react-map-gl/maplibre";
import { locations, type Location } from "../data/locations";
import type { JSX } from "react";

interface LocationMarkersProps {
  onSelect: (location: Location) => void;
  selectedName: string | null;
}

export function LocationMarkers({
  onSelect,
  selectedName,
}: LocationMarkersProps): JSX.Element {
  return (
    <>
      {locations.map((loc) => {
        const isSelected = loc.name === selectedName;
        return (
          <Marker
            key={loc.name}
            longitude={loc.lon}
            latitude={loc.lat}
            anchor="center"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              onSelect(loc);
            }}
          >
            <div className="group cursor-pointer flex flex-col items-center">
              <div
                className={`w-3 h-3 rounded-full border-2 transition-all
                  ${
                    isSelected
                      ? "bg-gold border-gold scale-150 shadow-lg shadow-gold/40"
                      : "bg-sepia/80 border-sepia hover:bg-gold hover:border-gold hover:scale-125"
                  }`}
              />
              <span
                className={`mt-1 font-serif text-[10px] leading-none whitespace-nowrap
                  transition-opacity pointer-events-none select-none
                  ${isSelected ? "text-gold font-bold opacity-100" : "text-ink-light/80 opacity-0 group-hover:opacity-100"}`}
                style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}
              >
                {loc.name}
              </span>
            </div>
          </Marker>
        );
      })}
    </>
  );
}
