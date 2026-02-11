import { use, type JSX } from "react";

const cache = new Map<string, Promise<string>>();

function fetchWikipediaExtract(cityName: string): Promise<string> {
  if (cache.has(cityName)) return cache.get(cityName)!;

  const promise = fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cityName)}`,
  )
    .then((res) => {
      if (!res.ok) throw new Error("Not found");
      return res.json();
    })
    .then((data: { extract?: string }) => data.extract ?? "No extract available.")
    .catch(() => "Could not load Wikipedia content for this location.");

  cache.set(cityName, promise);
  return promise;
}

interface WikipediaContentProps {
  cityName: string;
}

export function WikipediaContent({
  cityName,
}: WikipediaContentProps): JSX.Element {
  const extract = use(fetchWikipediaExtract(cityName));

  return (
    <p className="font-body text-sm leading-relaxed text-ink-light">
      {extract}
    </p>
  );
}
