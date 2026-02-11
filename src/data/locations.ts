export interface Location {
  name: string;
  modern_name: string;
  lat: number;
  lon: number;
}

export const locations: Location[] = [
  { name: "Antioch", modern_name: "Antakya, Turkey", lat: 36.202, lon: 36.16 },
  {
    name: "Ctesiphon",
    modern_name: "Al-Mada'in, Iraq",
    lat: 33.093,
    lon: 44.58,
  },
  { name: "Merv", modern_name: "Mary, Turkmenistan", lat: 37.66, lon: 62.18 },
  {
    name: "Samarkand",
    modern_name: "Samarkand, Uzbekistan",
    lat: 39.654,
    lon: 66.959,
  },
  {
    name: "Bukhara",
    modern_name: "Bukhara, Uzbekistan",
    lat: 39.768,
    lon: 64.455,
  },
  {
    name: "Xi'an (Chang'an)",
    modern_name: "Xi'an, China",
    lat: 34.341,
    lon: 108.939,
  },
  {
    name: "Constantinople",
    modern_name: "Istanbul, Turkey",
    lat: 41.008,
    lon: 28.978,
  },
  { name: "Tyre", modern_name: "Tyre, Lebanon", lat: 33.27, lon: 35.19 },
  { name: "Babylon", modern_name: "Hillah, Iraq", lat: 32.536, lon: 44.42 },
  { name: "Taxila", modern_name: "Taxila, Pakistan", lat: 33.746, lon: 72.839 },
  { name: "Khotan", modern_name: "Hotan, China", lat: 37.114, lon: 79.922 },
  { name: "Kashgar", modern_name: "Kashi, China", lat: 39.467, lon: 75.989 },
  { name: "Rayy", modern_name: "Rey, Iran", lat: 35.594, lon: 51.442 },
  {
    name: "Nishapur",
    modern_name: "Nishapur, Iran",
    lat: 36.213,
    lon: 58.795,
  },
  {
    name: "Herat",
    modern_name: "Herat, Afghanistan",
    lat: 34.352,
    lon: 62.204,
  },
  {
    name: "Kabul",
    modern_name: "Kabul, Afghanistan",
    lat: 34.555,
    lon: 69.207,
  },
  { name: "Venice", modern_name: "Venice, Italy", lat: 45.44, lon: 12.315 },
  { name: "Genoa", modern_name: "Genoa, Italy", lat: 44.405, lon: 8.946 },
  { name: "Baghdad", modern_name: "Baghdad, Iraq", lat: 33.315, lon: 44.366 },
  {
    name: "Damascus",
    modern_name: "Damascus, Syria",
    lat: 33.513,
    lon: 36.276,
  },
];

export const locationsJson = JSON.stringify(locations);
