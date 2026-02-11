/// <reference types="vite/client" />

declare module "/wasm/silkatlas_wasm.js" {
  export default function init(): Promise<void>;
  export function search(query: string, data: string): string;
}
