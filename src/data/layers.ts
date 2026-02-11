import type { Feature, Polygon, Point } from "geojson";

export const steppePolygon: Feature<Polygon> = {
  type: "Feature",
  properties: { name: "The Great Steppe" },
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [30, 46],
        [35, 49],
        [40, 50],
        [50, 51],
        [60, 50],
        [70, 50],
        [80, 48],
        [90, 48],
        [100, 47],
        [110, 47],
        [115, 46],
        [115, 43],
        [110, 42],
        [100, 42],
        [90, 43],
        [80, 42],
        [70, 42],
        [60, 43],
        [50, 45],
        [40, 45],
        [35, 45],
        [30, 46],
      ],
    ],
  },
};

export interface SeaLabel {
  name: string;
  coordinates: [number, number];
}

export const seaLabels: SeaLabel[] = [
  { name: "Mediterranean Sea", coordinates: [18, 35] },
  { name: "Black Sea", coordinates: [34, 43] },
  { name: "Caspian Sea", coordinates: [51, 41] },
  { name: "Persian Gulf", coordinates: [51, 27] },
  { name: "Indian Ocean", coordinates: [72, 10] },
];

export const seaLabelGeoJson: Feature<Point>[] = seaLabels.map((s) => ({
  type: "Feature",
  properties: { name: s.name },
  geometry: { type: "Point", coordinates: s.coordinates },
}));
