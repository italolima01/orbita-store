"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export interface BagLine {
  productSlug: string;
  productName: string;
  colorName: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

interface BagContextValue {
  lines: BagLine[];
  count: number;
  addLine: (line: BagLine) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
}

export function bagLineKey(line: Pick<BagLine, "productSlug" | "colorName" | "size">): string {
  return `${line.productSlug}|${line.colorName}|${line.size}`;
}

const BagContext = createContext<BagContextValue | null>(null);
const STORAGE_KEY = "orbita-store-sacola-v1";

// Sacola guardada no aparelho. useSyncExternalStore lê o
// armazenamento local sem divergir da renderização do servidor.
let cachedRaw: string | null = null;
let cachedLines: BagLine[] = [];
const listeners = new Set<() => void>();

function readLines(): BagLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedLines = raw ? (JSON.parse(raw) as BagLine[]) : [];
    }
  } catch {
    cachedLines = [];
  }
  return cachedLines;
}

function writeLines(next: BagLine[]) {
  cachedLines = next;
  cachedRaw = JSON.stringify(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, cachedRaw);
  } catch {
    // Sacola local é conveniência. Sem armazenamento, segue na memória.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const EMPTY_LINES: BagLine[] = [];

export function BagProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, readLines, () => EMPTY_LINES);
  const setLines = useCallback((update: (current: BagLine[]) => BagLine[]) => {
    writeLines(update(readLines()));
  }, []);

  const addLine = useCallback((line: BagLine) => {
    setLines((current) => {
      const key = bagLineKey(line);
      const existing = current.find((item) => bagLineKey(item) === key);
      if (!existing) return [...current, line];
      return current.map((item) =>
        bagLineKey(item) === key ? { ...item, quantity: item.quantity + line.quantity } : item,
      );
    });
  }, [setLines]);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((item) => bagLineKey(item) !== key)
        : current.map((item) => (bagLineKey(item) === key ? { ...item, quantity } : item)),
    );
  }, [setLines]);

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((item) => bagLineKey(item) !== key));
  }, [setLines]);

  const value = useMemo<BagContextValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      addLine,
      setQuantity,
      removeLine,
    }),
    [lines, addLine, setQuantity, removeLine],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const context = useContext(BagContext);
  if (!context) throw new Error("useBag precisa do BagProvider.");
  return context;
}

