import {
  useState,
  useEffect,
  useRef,
  useTransition,
  type JSX,
} from "react";
import { useWasm, type SearchResult } from "../hooks/useWasm";
import { locationsJson } from "../data/locations";
import type { Location } from "../data/locations";

interface CommandBarProps {
  onSelect: (location: Location) => void;
  hasSelection?: boolean;
}

export function CommandBar({ onSelect, hasSelection }: CommandBarProps): JSX.Element {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const { search, ready } = useWasm();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        setResults([]);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  function handleInput(value: string) {
    setQuery(value);
    startTransition(() => {
      if (ready && value.trim().length > 0) {
        const hits = search(value, locationsJson);
        setResults(hits);
      } else {
        setResults([]);
      }
    });
  }

  function handleSelect(result: SearchResult) {
    onSelect({
      name: result.name,
      modern_name: result.modern_name,
      lat: result.lat,
      lon: result.lon,
    });
    setOpen(false);
    setQuery("");
    setResults([]);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50
          bg-parchment/95 backdrop-blur-sm border border-gold/40
          rounded-xl px-4 py-2.5 sm:px-6 font-serif text-ink-light
          shadow-lg hover:border-gold hover:shadow-xl
          transition-all cursor-pointer
          ${hasSelection ? "max-sm:hidden" : ""}`}
      >
        <span className="flex items-center gap-2 sm:gap-3">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <span className="max-sm:sr-only">Search ancient cities...</span>
          <kbd className="hidden sm:inline text-xs bg-parchment-dark px-1.5 py-0.5 rounded border border-gold/30 font-sans">
            Ctrl+K
          </kbd>
        </span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[5vh] sm:pt-[12vh]">
      <div
        className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
        onClick={() => {
          setOpen(false);
          setQuery("");
          setResults([]);
        }}
      />
      <div className="relative w-full max-w-lg mx-3 sm:mx-auto bg-parchment border border-gold/50 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-4 border-b border-gold/20">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gold shrink-0"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleInput(e.target.value)}
            placeholder="Search cities along the Silk Road..."
            className="flex-1 bg-transparent font-body text-lg text-ink
              placeholder:text-ink-light/50 outline-none"
          />
          {isPending && (
            <div className="w-4 h-4 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          )}
          <button
            className="shrink-0 flex items-center justify-center w-7 h-7 sm:w-auto sm:h-auto sm:px-1.5 sm:py-0.5 rounded-lg sm:rounded bg-parchment-dark border border-gold/30 text-ink-light cursor-pointer"
            onClick={() => {
              setOpen(false);
              setQuery("");
              setResults([]);
            }}
            aria-label="Close search"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="sm:hidden"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
            <kbd className="hidden sm:inline text-xs font-sans">ESC</kbd>
          </button>
        </div>

        {results.length > 0 && (
          <ul className="py-2 max-h-80 overflow-y-auto">
            {results.map((r) => (
              <li key={r.name}>
                <button
                  onClick={() => handleSelect(r)}
                  className="w-full px-5 py-3 text-left hover:bg-gold/10
                    transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span className="font-serif text-ink font-semibold">
                      {r.name}
                    </span>
                    <span className="ml-2 text-sm text-ink-light font-body">
                      {r.modern_name}
                    </span>
                  </div>
                  <span className="text-xs text-gold font-sans">
                    {(r.score * 100).toFixed(0)}%
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {query.trim().length > 0 && results.length === 0 && !isPending && (
          <div className="px-5 py-6 text-center text-ink-light/60 font-body">
            No cities found matching "{query}"
          </div>
        )}
      </div>
    </div>
  );
}
