import { useState, useCallback, useRef, type JSX } from "react";
import Map, { type MapRef } from "react-map-gl/maplibre";
import type { Location } from "../data/locations";
import { LocationMarkers } from "./LocationMarkers";
import { ContextLayers } from "./ContextLayers";
import { CommandBar } from "./CommandBar";
import { ContextSidebar } from "./ContextSidebar";

const INITIAL_VIEW = {
  longitude: 65.0,
  latitude: 34.0,
  zoom: 3,
};

const MAP_STYLE =
  "https://basemaps.cartocdn.com/gl/voyager-nolabels-gl-style/style.json";

export function MapView(): JSX.Element {
  const mapRef = useRef<MapRef>(null);
  const [selected, setSelected] = useState<Location | null>(null);
  const [showLayers, setShowLayers] = useState(false);

  const handleSelect = useCallback((location: Location) => {
    setSelected(location);
    mapRef.current?.flyTo({
      center: [location.lon, location.lat],
      zoom: 7,
      duration: 1500,
    });
  }, []);

  const handleZoom = useCallback((lat: number, lon: number) => {
    mapRef.current?.flyTo({
      center: [lon, lat],
      zoom: 10,
      duration: 1500,
    });
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div className="relative w-full h-full">
      <Map
        ref={mapRef}
        initialViewState={INITIAL_VIEW}
        style={{ width: "100%", height: "100%" }}
        mapStyle={MAP_STYLE}
      >
        <LocationMarkers
          onSelect={handleSelect}
          selectedName={selected?.name ?? null}
        />
        <ContextLayers visible={showLayers} />
      </Map>

      <CommandBar onSelect={handleSelect} hasSelection={selected !== null} />

      {/* Layers toggle */}
      <div className="fixed bottom-6 left-6 z-30">
        <button
          onClick={() => setShowLayers((v) => !v)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl
            font-serif text-sm shadow-lg border transition-all cursor-pointer
            ${
              showLayers
                ? "bg-gold/90 text-parchment border-gold shadow-gold/20"
                : "bg-parchment/95 text-ink-light border-gold/40 hover:border-gold"
            }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          Landmarks
        </button>
      </div>

      <ContextSidebar
        location={selected}
        onClose={handleClose}
        onZoom={handleZoom}
      />
    </div>
  );
}
