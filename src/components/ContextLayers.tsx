import { Source, Layer, Marker } from "react-map-gl/maplibre";
import { steppePolygon, seaLabels } from "../data/layers";
import type { JSX } from "react";

interface ContextLayersProps {
  visible: boolean;
}

export function ContextLayers({ visible }: ContextLayersProps): JSX.Element | null {
  if (!visible) return null;

  return (
    <>
      <Source id="steppe" type="geojson" data={steppePolygon}>
        <Layer
          id="steppe-fill"
          type="fill"
          paint={{
            "fill-color": "#c4a96a",
            "fill-opacity": 0.12,
          }}
        />
        <Layer
          id="steppe-outline"
          type="line"
          paint={{
            "line-color": "#b8860b",
            "line-width": 1.5,
            "line-dasharray": [4, 3],
            "line-opacity": 0.5,
          }}
        />
      </Source>

      {/* Steppe label */}
      <Marker longitude={70} latitude={47} anchor="center">
        <span
          className="font-serif italic text-gold/60 text-sm tracking-widest pointer-events-none select-none whitespace-nowrap"
          style={{ textShadow: "0 1px 3px rgba(255,255,255,0.8)" }}
        >
          THE GREAT STEPPE
        </span>
      </Marker>

      {/* Sea labels */}
      {seaLabels.map((sea) => (
        <Marker
          key={sea.name}
          longitude={sea.coordinates[0]}
          latitude={sea.coordinates[1]}
          anchor="center"
        >
          <span
            className="font-serif italic text-sea text-xs tracking-wider pointer-events-none select-none whitespace-nowrap"
            style={{ textShadow: "0 1px 2px rgba(255,255,255,0.9)" }}
          >
            {sea.name}
          </span>
        </Marker>
      ))}
    </>
  );
}
