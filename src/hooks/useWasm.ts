import { useState, useEffect, useCallback } from "react";

interface WasmModule {
  search: (query: string, data: string) => string;
}

export interface SearchResult {
  name: string;
  modern_name: string;
  lat: number;
  lon: number;
  score: number;
}

export function useWasm() {
  const [wasm, setWasm] = useState<WasmModule | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadWasm() {
      try {
        const wasmUrl = new URL("/wasm/silkatlas_wasm.js", window.location.origin).href;
        const module = await import(/* @vite-ignore */ wasmUrl);
        await module.default();
        if (!cancelled) {
          setWasm(module);
          setLoading(false);
        }
      } catch (err) {
        console.error("Failed to load WASM module:", err);
        if (!cancelled) setLoading(false);
      }
    }

    loadWasm();
    return () => {
      cancelled = true;
    };
  }, []);

  const search = useCallback(
    (query: string, data: string): SearchResult[] => {
      if (!wasm || !query.trim()) return [];
      try {
        const resultStr = wasm.search(query, data);
        return JSON.parse(resultStr);
      } catch {
        return [];
      }
    },
    [wasm],
  );

  return { search, loading, ready: !loading && wasm !== null };
}
