"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Variant = "calm" | "dense" | "playful";

type Ctx = {
  variant: Variant;
  setVariant: (v: Variant) => void;
};

const VariantCtx = createContext<Ctx | null>(null);

const STORAGE_KEY = "globaldash:variant";

export function VariantProvider({ children, initial = "calm" }: { children: React.ReactNode; initial?: Variant }) {
  const [variant, setVariantState] = useState<Variant>(initial);

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY)) as Variant | null;
    if (stored && ["calm", "dense", "playful"].includes(stored)) {
      setVariantState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-variant", variant);
  }, [variant]);

  const setVariant = (v: Variant) => {
    setVariantState(v);
    try {
      localStorage.setItem(STORAGE_KEY, v);
    } catch {}
  };

  return <VariantCtx.Provider value={{ variant, setVariant }}>{children}</VariantCtx.Provider>;
}

export function useVariant() {
  const ctx = useContext(VariantCtx);
  if (!ctx) throw new Error("useVariant must be used inside VariantProvider");
  return ctx;
}
